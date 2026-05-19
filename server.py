#!/usr/bin/env python3
"""
ChatBuddy - Local Web Server & Ollama Proxy
Author: Google Deepmind Pair Programming Assistant
Uses only Python Standard Libraries (Zero External Dependencies)
"""

import http.server
import socketserver
import urllib.request
import urllib.error
import socket
import json
import sys
import os
import time
import random

PORT = 8000
OLLAMA_URL = "http://127.0.0.1:11434"

def load_env(env_path=".env"):
    if os.path.exists(env_path):
        with open(env_path, "r", encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                key, val = line.split("=", 1)
                key = key.strip()
                val = val.strip().strip("'\"")
                os.environ[key] = val

# Load local environment variables from .env file securely
load_env()
SMTP_HOST = os.environ.get("SMTP_HOST", "smtp.gmail.com")
try:
    SMTP_PORT = int(os.environ.get("SMTP_PORT", "587"))
except ValueError:
    SMTP_PORT = 587
SMTP_USER = os.environ.get("SMTP_USER", "")
SMTP_PASS = os.environ.get("SMTP_PASS", "")

ACTIVE_OTPS = {}

def send_otp_email(email, otp, smtp_host, smtp_port, smtp_user, smtp_pass):
    import smtplib
    from email.mime.text import MIMEText
    from email.mime.multipart import MIMEMultipart
    
    html_content = f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <title>ChatBuddy Verification Code</title>
        <style>
            body {{
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                background-color: #07050f;
                color: #f3f4f6;
                padding: 40px 20px;
                margin: 0;
            }}
            .card {{
                max-width: 480px;
                margin: 0 auto;
                background: linear-gradient(135deg, rgba(25, 20, 50, 0.6) 0%, rgba(10, 8, 25, 0.8) 100%);
                border: 1px solid rgba(255, 255, 255, 0.08);
                border-radius: 18px;
                padding: 40px;
                box-shadow: 0 15px 35px rgba(0, 0, 0, 0.6);
                text-align: center;
            }}
            .logo {{
                font-size: 28px;
                font-weight: 800;
                background: linear-gradient(135deg, #7c3aed 0%, #db2777 50%, #2563eb 100%);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                margin-bottom: 24px;
                letter-spacing: 0.5px;
                display: inline-block;
            }}
            .logo span {{
                color: #9ca3af;
                font-size: 18px;
                font-weight: 300;
                margin-left: 4px;
                -webkit-text-fill-color: #9ca3af;
            }}
            h2 {{
                font-size: 22px;
                color: #ffffff;
                margin-bottom: 12px;
            }}
            p {{
                font-size: 14px;
                color: #9ca3af;
                line-height: 1.6;
                margin-bottom: 30px;
            }}
            .otp-container {{
                background: rgba(255, 255, 255, 0.04);
                border: 1px dashed rgba(139, 92, 246, 0.4);
                border-radius: 12px;
                padding: 16px 24px;
                font-size: 32px;
                font-weight: 800;
                color: #ec4899;
                letter-spacing: 6px;
                display: inline-block;
                margin: 10px 0 30px 0;
                box-shadow: 0 0 20px rgba(139, 92, 246, 0.15);
            }}
            .footer {{
                font-size: 11px;
                color: #6b7280;
                margin-top: 40px;
                border-top: 1px solid rgba(255, 255, 255, 0.05);
                padding-top: 20px;
            }}
        </style>
    </head>
    <body>
        <div class="card">
            <div class="logo">Chat<span style="color:#9ca3af;font-size:18px;font-weight:300;margin-left:4px;">Buddy</span></div>
            <h2 style="color:white;font-size:22px;margin-top:20px;margin-bottom:12px;">Authentication Code</h2>
            <p>Please enter the following one-time password to verify your email address and unlock your secure private workspace.</p>
            <div class="otp-container">{otp}</div>
            <p style="font-size: 12px; color: #6b7280;">This code is private and expires in 5 minutes. If you did not request this code, you can safely ignore this email.</p>
            <div class="footer">
                Powered by ChatBuddy Private Local AI Engine
            </div>
        </div>
    </body>
    </html>
    """

    msg = MIMEMultipart('alternative')
    msg['Subject'] = "🔮 ChatBuddy - Your OTP Verification Code"
    msg['From'] = smtp_user
    msg['To'] = email

    part = MIMEText(html_content, 'html')
    msg.attach(part)

    server = None
    try:
        if int(smtp_port) == 465:
            server = smtplib.SMTP_SSL(smtp_host, int(smtp_port), timeout=5)
        else:
            server = smtplib.SMTP(smtp_host, int(smtp_port), timeout=5)
            server.ehlo()
            server.starttls()
            server.ehlo()
            
        server.login(smtp_user, smtp_pass)
        server.sendmail(smtp_user, email, msg.as_string())
        return True, "Email sent successfully"
    except Exception as e:
        print("SMTP Error sending email:", e)
        return False, str(e)
    finally:
        if server:
            try:
                server.quit()
            except Exception:
                pass

def search_duckduckgo(query):
    import urllib.parse
    import urllib.request
    import re
    
    try:
        url = f"https://html.duckduckgo.com/html/?q={urllib.parse.quote(query)}"
        req = urllib.request.Request(
            url, 
            headers={'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'}
        )
        with urllib.request.urlopen(req, timeout=5) as response:
            html = response.read().decode('utf-8')
        
        # Extract snippets using regex
        snippets = re.findall(r'<a class="result__snippet"[^>]*>(.*?)</a>', html, re.DOTALL)
        
        results = []
        for i in range(min(5, len(snippets))):
            # Clean HTML tags
            snippet = re.sub(r'<[^>]+>', '', snippets[i]).strip()
            # Decode HTML entities
            snippet = snippet.replace('&amp;', '&').replace('&lt;', '<').replace('&gt;', '>').replace('&quot;', '"').replace('&#x27;', "'").replace('&#x2F;', '/')
            results.append(snippet)
            
        return results
    except Exception as e:
        print("Web search failed:", e)
        return []

class ChatBuddyProxyHandler(http.server.SimpleHTTPRequestHandler):
    
    def end_headers(self):
        # Enable CORS headers for development/direct requests
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()

    def do_OPTIONS(self):
        # Handle preflight CORS requests
        self.send_response(204)
        self.end_headers()

    def do_POST(self):
        # Send OTP Endpoint
        if self.path == "/api/send-otp":
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            try:
                data = json.loads(post_data.decode('utf-8'))
                email = data.get("email", "").strip()
                
                # Check for optional custom SMTP parameters from UI (Path B)
                custom_host = data.get("smtp_host", "").strip()
                custom_port = data.get("smtp_port")
                custom_user = data.get("smtp_user", "").strip()
                custom_pass = data.get("smtp_pass", "").strip()
                
                if custom_user and custom_pass:
                    # Use custom credentials with automated Gmail host/port defaults
                    smtp_host_val = custom_host if custom_host else "smtp.gmail.com"
                    try:
                        smtp_port_val = int(custom_port) if custom_port else 587
                    except ValueError:
                        smtp_port_val = 587
                    smtp_user_val = custom_user
                    smtp_pass_val = custom_pass
                else:
                    # Fallback to server-side loaded environmental variables
                    if not SMTP_USER or SMTP_USER == "your-email@gmail.com" or not SMTP_PASS or SMTP_PASS == "your-app-password":
                        self.send_error_response(500, "SMTP Server is not configured. Please create a .env file and set SMTP_USER and SMTP_PASS variables.")
                        return
                    smtp_host_val = SMTP_HOST
                    smtp_port_val = SMTP_PORT
                    smtp_user_val = SMTP_USER
                    smtp_pass_val = SMTP_PASS
                
                if not email:
                    self.send_error_response(400, "Missing recipient email address")
                    return
                
                # Generate a secure 6-digit OTP
                otp = f"{random.randint(100000, 999999)}"
                
                success, err_msg = send_otp_email(email, otp, smtp_host_val, smtp_port_val, smtp_user_val, smtp_pass_val)
                if success:
                    ACTIVE_OTPS[email] = {
                        "otp": otp,
                        "timestamp": time.time()
                    }
                    self.send_response(200)
                    self.send_header('Content-Type', 'application/json')
                    self.end_headers()
                    self.wfile.write(json.dumps({"success": True}).encode('utf-8'))
                else:
                    self.send_error_response(500, f"Failed to send email: {err_msg}")
            except Exception as e:
                self.send_error_response(500, f"Error processing OTP request: {str(e)}")
                
        # Verify OTP Endpoint
        elif self.path == "/api/verify-otp":
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            try:
                data = json.loads(post_data.decode('utf-8'))
                email = data.get("email", "").strip()
                otp = data.get("otp", "").strip()
                
                if not email or not otp:
                    self.send_error_response(400, "Missing required verification parameters")
                    return
                
                record = ACTIVE_OTPS.get(email)
                if not record:
                    self.send_error_response(400, "No active OTP request found for this email")
                    return
                
                current_time = time.time()
                # 5 minute expiration
                if current_time - record["timestamp"] > 300:
                    del ACTIVE_OTPS[email]
                    self.send_error_response(400, "Verification code has expired. Please request a new OTP.")
                    return
                
                if record["otp"] == otp:
                    del ACTIVE_OTPS[email]
                    self.send_response(200)
                    self.send_header('Content-Type', 'application/json')
                    self.end_headers()
                    
                    token = f"session_{int(time.time())}_{random.randint(1000, 9999)}"
                    self.wfile.write(json.dumps({"success": True, "token": token}).encode('utf-8'))
                else:
                    self.send_error_response(400, "Invalid verification code. Please try again.")
            except Exception as e:
                self.send_error_response(500, f"Error processing verification: {str(e)}")

        # Proxy Ollama Chat API
        elif self.path == "/api/chat":
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            
            # Forward the request to Ollama
            req = urllib.request.Request(
                f"{OLLAMA_URL}/api/chat",
                data=post_data,
                headers={'Content-Type': 'application/json'}
            )
            
            try:
                # Send the response back chunk-by-chunk to maintain real-time streaming!
                with urllib.request.urlopen(req) as response:
                    self.send_response(200)
                    self.send_header('Content-Type', 'application/json')
                    self.end_headers()
                    
                    # Stream line-by-line so that each JSON token object is sent instantly
                    for line in response:
                        self.wfile.write(line)
                        self.wfile.flush()
            except urllib.error.URLError as e:
                self.send_error_response(503, f"Ollama not running: {str(e)}")
            except Exception as e:
                self.send_error_response(500, f"Internal Proxy Error: {str(e)}")
        else:
            super().do_POST()

    def do_GET(self):
        # Real-time Web Search Proxy for ChatBuddy
        if self.path.startswith("/api/search"):
            # Extract search query
            parsed_url = urllib.parse.urlparse(self.path)
            query_params = urllib.parse.parse_qs(parsed_url.query)
            query = query_params.get('q', [''])[0]
            
            if not query:
                self.send_response(200)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({"results": []}).encode('utf-8'))
                return
                
            # Perform anonymous Web search via DuckDuckGo Scraper
            results = search_duckduckgo(query)
            
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps({"results": results}).encode('utf-8'))
            
        # Proxy Ollama Tag/Models API
        elif self.path == "/api/tags":
            try:
                req = urllib.request.Request(f"{OLLAMA_URL}/api/tags")
                with urllib.request.urlopen(req) as response:
                    self.send_response(200)
                    self.send_header('Content-Type', 'application/json')
                    self.end_headers()
                    self.wfile.write(response.read())
            except urllib.error.URLError as e:
                self.send_error_response(503, f"Ollama not running: {str(e)}")
            except Exception as e:
                self.send_error_response(500, f"Internal Proxy Error: {str(e)}")
        # Get Auth Configuration (is SMTP configured on the server?)
        elif self.path == "/api/auth-config":
            is_configured = bool(SMTP_USER and SMTP_USER != "your-email@gmail.com" and SMTP_PASS and SMTP_PASS != "your-app-password")
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps({"smtp_configured": is_configured}).encode('utf-8'))
        else:
            # Serve local static assets from the current directory
            super().do_GET()

    def send_error_response(self, code, message):
        self.send_response(code)
        self.send_header('Content-Type', 'application/json')
        self.end_headers()
        err_json = json.dumps({"error": message}).encode('utf-8')
        self.wfile.write(err_json)

def get_local_ip():
    """Helper to find local IP for home network sharing."""
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        # Doesn't have to be reachable, just triggers local IP identification
        s.connect(('10.255.255.255', 1))
        IP = s.getsockname()[0]
    except Exception:
        IP = '127.0.0.1'
    finally:
        s.close()
    return IP

def run_server():
    # If the production build folder "dist" exists, serve from inside it!
    if os.path.exists("dist"):
        print("Production build folder 'dist' detected. Serving compiled React assets...")
        os.chdir("dist")
    else:
        print("Production build 'dist' folder not found. Serving workspace files directly...")
        
    socketserver.TCPServer.allow_reuse_address = True
    
    with socketserver.TCPServer(("", PORT), ChatBuddyProxyHandler) as httpd:
        local_ip = get_local_ip()
        print("\n" + "="*50)
        print("   🔮 CHATBUDDY - LOCAL ENGINE SERVER ONLINE 🔮")
        print("="*50)
        print(f"  • Open locally:   http://localhost:{PORT}")
        print(f"  • Open in network: http://{local_ip}:{PORT}")
        print("  • Model Backend:  Ollama running on port 11434")
        print("="*50)
        print("Press Ctrl+C to stop the server...\n")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nShutting down ChatBuddy Server. Good bye!")
            sys.exit(0)

if __name__ == "__main__":
    run_server()
