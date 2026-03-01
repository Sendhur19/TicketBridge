from celery import Celery
import os

# Create Celery instance
celery = Celery(
    "ticketbridge",
    broker=os.getenv("CELERY_BROKER_URL"),
    backend=os.getenv("CELERY_RESULT_BACKEND"),
)

# 🔥 IMPORTANT — tell Celery where tasks exist
celery.autodiscover_tasks(["app.workers"])

# Optional basic config
celery.conf.update(
    task_serializer="json",
    accept_content=["json"],
    result_serializer="json",
    timezone="UTC",
    enable_utc=True,
)