from app.core.config import settings
import logging

logger = logging.getLogger(__name__)


def process_payment(booking_ids: list):
    """
    Simulated payment processing - updates payment status to PAID
    """
    logger.info(f"Processing payment for bookings: {booking_ids}")
    import time as time_module
    time_module.sleep(1)

    from app.db.session import SessionLocal
    from app.models.booking import Booking

    db = SessionLocal()
    try:
        bookings = db.query(Booking).filter(Booking.id.in_(booking_ids)).all()
        for b in bookings:
            b.payment_status = "PAID"
        db.commit()
        logger.info(f"Payment successful for bookings: {booking_ids}")
        return True
    except Exception as e:
        db.rollback()
        logger.error(f"Payment processing failed: {e}")
        return False
    finally:
        db.close()


def send_booking_confirmation_email(
    user_email: str,
    movie_title: str,
    seat_number: str,
    booking_id: int,
    category: str,
    total_paid: int
):
    """
    Send a real confirmation email via SMTP (called as a background task)
    """
    import smtplib
    from email.mime.text import MIMEText
    from email.mime.multipart import MIMEMultipart

    logger.info(f"Sending confirmation email to {user_email} for booking {booking_id}...")

    subject = f"🎬 Booking Confirmed: {movie_title}"
    body = f"""
    <html>
    <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 12px 12px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 28px;">🎟️ TicketBridge</h1>
            <p style="color: rgba(255,255,255,0.85); margin: 5px 0 0 0;">Your movie experience awaits!</p>
        </div>
        <div style="background: #ffffff; padding: 30px; border: 1px solid #e8e8e8; border-top: none;">
            <h2 style="color: #333; margin-top: 0;">Booking Confirmed Successfully! ✅</h2>
            <p style="color: #666;">Dear Customer,</p>
            <p style="color: #666;">Your booking for <strong style="color: #667eea;">{movie_title}</strong> has been confirmed. Get ready for an amazing experience!</p>
            <div style="background: #f8f9ff; border: 1px solid #e0e7ff; border-radius: 8px; padding: 20px; margin: 20px 0;">
                <h3 style="margin: 0 0 15px 0; color: #333;">Booking Details</h3>
                <table style="width: 100%; border-collapse: collapse;">
                    <tr>
                        <td style="padding: 8px 0; color: #666; font-weight: bold;">Booking ID:</td>
                        <td style="padding: 8px 0; color: #333;">#{booking_id}</td>
                    </tr>
                    <tr>
                        <td style="padding: 8px 0; color: #666; font-weight: bold;">Movie:</td>
                        <td style="padding: 8px 0; color: #333;">{movie_title}</td>
                    </tr>
                    <tr>
                        <td style="padding: 8px 0; color: #666; font-weight: bold;">Seats:</td>
                        <td style="padding: 8px 0; color: #333;">{seat_number}</td>
                    </tr>
                    <tr>
                        <td style="padding: 8px 0; color: #666; font-weight: bold;">Category:</td>
                        <td style="padding: 8px 0; color: #333;">{category or 'Standard'}</td>
                    </tr>
                    <tr>
                        <td style="padding: 8px 0; color: #666; font-weight: bold;">Total Paid:</td>
                        <td style="padding: 8px 0; color: #333; font-size: 18px; font-weight: bold;">&#8377;{total_paid}</td>
                    </tr>
                </table>
            </div>
            <p style="color: #666; font-size: 13px;">Please arrive at the venue 15 minutes before the show time. Enjoy the movie! 🍿</p>
        </div>
        <div style="background: #f8f8f8; padding: 15px; border-radius: 0 0 12px 12px; text-align: center; border: 1px solid #e8e8e8; border-top: none;">
            <p style="margin: 0; color: #999; font-size: 13px;">Thank you for choosing TicketBridge!</p>
        </div>
    </body>
    </html>
    """

    msg = MIMEMultipart("alternative")
    msg['From'] = settings.SMTP_USER or "noreply@ticketbridge.com"
    msg['To'] = user_email
    msg['Subject'] = subject
    msg.attach(MIMEText(body, 'html'))

    smtp_server = settings.SMTP_SERVER
    smtp_port = settings.SMTP_PORT
    smtp_user = settings.SMTP_USER
    smtp_password = settings.SMTP_PASSWORD

    # Always save the email content to a local file so the user can easily view it during testing
    import os
    mail_file_path = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "last_confirmation_mail.html")
    with open(mail_file_path, "w", encoding="utf-8") as f:
        f.write(body)
    logger.info(f"   Email content saved locally to: {mail_file_path}")

    if smtp_server and smtp_port and smtp_user and smtp_password and smtp_user != "YOUR_GMAIL@gmail.com" and smtp_server != "smtp.example.com":
        try:
            with smtplib.SMTP(smtp_server, smtp_port, timeout=10) as server:
                server.ehlo()
                server.starttls()
                server.login(smtp_user, smtp_password)
                server.send_message(msg)
            logger.info(f"✅ Email sent successfully to {user_email}")
            return "Email sent and saved to file"
        except Exception as e:
            logger.error(f"❌ Failed to send email via SMTP: {e}")
            return f"SMTP Error: {str(e)} (Email saved to file)"
    else:
        logger.warning("⚠️  SMTP not configured. To enable real emails, update SMTP_* vars in .env")
        logger.info(f"   Would have sent to: {user_email}")
        logger.info(f"   Subject: {subject[:80]}")
        return "Email skipped (SMTP not configured) but saved to file"
