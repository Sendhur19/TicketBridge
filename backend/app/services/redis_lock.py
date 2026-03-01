import redis
import logging
from app.core.config import settings

logger = logging.getLogger(__name__)

# Initialize Redis client 
try:
    redis_client = redis.Redis.from_url(settings.REDIS_URL, decode_responses=True)
except Exception as e:
    logger.warning(f"Failed to connect to Redis: {e}. Redis LOCKING WILL NOT WORK.")
    redis_client = None

LOCK_TTL = 120 # 2 minutes

def lock_seat(movie_id: int, seat_number: str, user_id: int) -> bool:
    """
    Attempt to lock a seat in Redis using set nx. 
    Returns True if locked successfully or if Redis is down.
    """
    if not redis_client:
        return True
    
    try:
        key = f"seat_lock:{movie_id}:{seat_number}"
        # Setting EX explicitly to 120 sec. NX means "only set if not exists"
        success = redis_client.set(key, str(user_id), ex=LOCK_TTL, nx=True)
        return success if success is not None else True
    except Exception as e:
        logger.warning(f"Redis lock error: {e}")
        return True

def unlock_seat(movie_id: int, seat_number: str, user_id: int):
    """
    Release a seat lock if the user calling it is the one who locked it.
    """
    if not redis_client:
        return
    
    try:
        key = f"seat_lock:{movie_id}:{seat_number}"
        val = redis_client.get(key)
        if val and int(val) == user_id:
            redis_client.delete(key)
    except Exception as e:
        logger.warning(f"Redis unlock error: {e}")
