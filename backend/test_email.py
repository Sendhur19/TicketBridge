"""
Quick test to verify Gmail SMTP credentials are working.
Run: python test_email.py
"""
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

SMTP_SERVER = "smtp.gmail.com"
SMTP_PORT = 587
SMTP_USER = "sendhur.intern@gmail.com"
SMTP_PASSWORD = "tyeulhwwpdhylmcs"
TEST_RECIPIENT = SMTP_USER  # Send test email to itself

subject = "✅ TicketBridge Email Test"
body = """
<html><body style="font-family:Arial,sans-serif;max-width:500px;margin:auto;padding:20px">
  <div style="background:linear-gradient(135deg,#667eea,#764ba2);padding:25px;border-radius:12px 12px 0 0;text-align:center">
    <h1 style="color:white;margin:0">🎟️ TicketBridge</h1>
  </div>
  <div style="background:#fff;padding:25px;border:1px solid #e8e8e8;border-top:none">
    <h2 style="color:#333">Email Configuration Successful! ✅</h2>
    <p style="color:#666">Your Gmail SMTP is configured correctly. Booking confirmation emails will now be sent automatically after every successful booking.</p>
    <div style="background:#f0fff4;border:1px solid #9ae6b4;border-radius:8px;padding:15px;margin:15px 0">
      <p style="margin:0;color:#276749;font-weight:bold">🎉 Everything is working!</p>
    </div>
  </div>
</body></html>
"""

msg = MIMEMultipart("alternative")
msg["From"] = SMTP_USER
msg["To"] = TEST_RECIPIENT
msg["Subject"] = subject
msg.attach(MIMEText(body, "html"))

print(f"Connecting to {SMTP_SERVER}:{SMTP_PORT}...")
try:
    with smtplib.SMTP(SMTP_SERVER, SMTP_PORT, timeout=15) as server:
        server.ehlo()
        server.starttls()
        server.ehlo()
        server.login(SMTP_USER, SMTP_PASSWORD)
        server.send_message(msg)
    print(f"✅ SUCCESS! Test email sent to {TEST_RECIPIENT}")
    print("   Check your Gmail inbox for the test email.")
except smtplib.SMTPAuthenticationError as e:
    print(f"❌ Authentication failed: {e}")
    print("   Check your Gmail address and App Password.")
except Exception as e:
    print(f"❌ Error: {e}")
