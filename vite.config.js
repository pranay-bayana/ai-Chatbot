import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { execFileSync } from 'child_process'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const SMTP_HOST = env.SMTP_HOST || "smtp.gmail.com";
  const SMTP_PORT = parseInt(env.SMTP_PORT || "587", 10);
  const SMTP_USER = env.SMTP_USER || "";
  const SMTP_PASS = env.SMTP_PASS || "";

  return {
    plugins: [
    react(),
    {
      name: 'auth-middleware',
      configureServer(server) {
        const ACTIVE_OTPS = new Map();
        
        server.middlewares.use(async (req, res, next) => {
          if (!req.url) {
            next();
            return;
          }

          if (req.url === '/api/auth-config' && req.method === 'GET') {
            res.setHeader('Content-Type', 'application/json');
            res.setHeader('Access-Control-Allow-Origin', '*');
            const isConfigured = !!(SMTP_USER && SMTP_USER !== 'your-email@gmail.com' && SMTP_PASS && SMTP_PASS !== 'your-app-password');
            res.end(JSON.stringify({ smtp_configured: isConfigured }));
            return;
          }
          
          if (req.url === '/api/send-otp' && req.method === 'POST') {
            res.setHeader('Content-Type', 'application/json');
            res.setHeader('Access-Control-Allow-Origin', '*');
            
            try {
              const body = await new Promise((resolve, reject) => {
                let chunks = '';
                req.on('data', chunk => { chunks += chunk; });
                req.on('end', () => resolve(chunks));
                req.on('error', err => reject(err));
              });
              
              const { email, smtp_host, smtp_port, smtp_user, smtp_pass } = JSON.parse(body);
              if (!email) {
                res.statusCode = 400;
                res.end(JSON.stringify({ error: 'Missing recipient email address' }));
                return;
              }

              let hostVal, portVal, userVal, passVal;
              if (smtp_user && smtp_pass) {
                hostVal = smtp_host || "smtp.gmail.com";
                portVal = parseInt(smtp_port || "587", 10);
                userVal = smtp_user;
                passVal = smtp_pass;
              } else {
                if (!SMTP_USER || SMTP_USER === 'your-email@gmail.com' || !SMTP_PASS || SMTP_PASS === 'your-app-password') {
                  res.statusCode = 500;
                  res.end(JSON.stringify({ error: 'SMTP Server is not configured. Please create a .env file and set SMTP_USER and SMTP_PASS variables.' }));
                  return;
                }
                hostVal = SMTP_HOST;
                portVal = SMTP_PORT;
                userVal = SMTP_USER;
                passVal = SMTP_PASS;
              }
              
              const otp = Math.floor(100000 + Math.random() * 900000).toString();
              
              const pythonScript = `
import sys, smtplib, json
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

try:
    email = sys.argv[1]
    otp = sys.argv[2]
    smtp_host = sys.argv[3]
    smtp_port = int(sys.argv[4])
    smtp_user = sys.argv[5]
    smtp_pass = sys.argv[6]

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
    if smtp_port == 465:
        server = smtplib.SMTP_SSL(smtp_host, smtp_port, timeout=5)
    else:
        server = smtplib.SMTP(smtp_host, smtp_port, timeout=5)
        server.ehlo()
        server.starttls()
        server.ehlo()
        
    server.login(smtp_user, smtp_pass)
    server.sendmail(smtp_user, email, msg.as_string())
    server.quit()
    print(json.dumps({"success": True}))
except Exception as e:
    print(json.dumps({"success": False, "error": str(e)}))
`;

              const output = execFileSync('python3', [
                '-c', pythonScript,
                email, otp, hostVal, portVal.toString(), userVal, passVal
              ], { encoding: 'utf-8' });
              
              const resJson = JSON.parse(output.trim());
              if (resJson.success) {
                ACTIVE_OTPS.set(email, { otp, timestamp: Date.now() });
                res.end(JSON.stringify({ success: true }));
              } else {
                res.statusCode = 500;
                res.end(JSON.stringify({ error: resJson.error }));
              }
            } catch (err) {
              console.error('SMTP dev dispatch failed:', err);
              res.statusCode = 500;
              res.end(JSON.stringify({ error: err.message }));
            }
            return;
          }
          
          if (req.url === '/api/verify-otp' && req.method === 'POST') {
            res.setHeader('Content-Type', 'application/json');
            res.setHeader('Access-Control-Allow-Origin', '*');
            
            try {
              const body = await new Promise((resolve, reject) => {
                let chunks = '';
                req.on('data', chunk => { chunks += chunk; });
                req.on('end', () => resolve(chunks));
                req.on('error', err => reject(err));
              });
              
              const { email, otp } = JSON.parse(body);
              if (!email || !otp) {
                res.statusCode = 400;
                res.end(JSON.stringify({ error: 'Missing required verification parameters' }));
                return;
              }
              
              const record = ACTIVE_OTPS.get(email);
              if (!record) {
                res.statusCode = 400;
                res.end(JSON.stringify({ error: 'No active OTP request found for this email' }));
                return;
              }
              
              if (Date.now() - record.timestamp > 300000) {
                ACTIVE_OTPS.delete(email);
                res.statusCode = 400;
                res.end(JSON.stringify({ error: 'Verification code has expired. Please request a new OTP.' }));
                return;
              }
              
              if (record.otp === otp) {
                ACTIVE_OTPS.delete(email);
                const token = `session_${Date.now()}_${Math.floor(1000 + Math.random() * 9000)}`;
                res.end(JSON.stringify({ success: true, token }));
              } else {
                res.statusCode = 400;
                res.end(JSON.stringify({ error: 'Invalid verification code. Please try again.' }));
              }
            } catch (err) {
              res.statusCode = 500;
              res.end(JSON.stringify({ error: err.message }));
            }
            return;
          }
          
          next();
        });
      }
    },
    {
      name: 'search-middleware',
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          if (req.url && req.url.startsWith('/api/search')) {
            const urlObj = new URL(req.url, 'http://localhost');
            const query = urlObj.searchParams.get('q') || '';
            res.setHeader('Content-Type', 'application/json');
            res.setHeader('Access-Control-Allow-Origin', '*');
            
            if (!query) {
              res.end(JSON.stringify({ results: [] }));
              return;
            }
            
            try {
              const ddgRes = await fetch(`https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`, {
                headers: {
                  'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
                }
              });
              const html = await ddgRes.text();
              
              const snippets = [];
              const snippetRegex = /<a class="result__snippet"[^>]*>(.*?)<\/a>/gs;
              let match;
              while ((match = snippetRegex.exec(html)) !== null && snippets.length < 5) {
                let snippet = match[1].replace(/<[^>]+>/g, '').trim();
                snippet = snippet
                  .replace(/&amp;/g, '&')
                  .replace(/&lt;/g, '<')
                  .replace(/&gt;/g, '>')
                  .replace(/&quot;/g, '"')
                  .replace(/&#x27;/g, "'")
                  .replace(/&#x2F;/g, '/');
                snippets.push(snippet);
              }
              
              res.end(JSON.stringify({ results: snippets }));
            } catch (err) {
              console.error('Vite Search Middleware Error:', err);
              res.end(JSON.stringify({ results: [] }));
            }
            return;
          }
          next();
        });
      }
    }
  ],
  server: {
    port: 8000,
    allowedHosts: true,
    proxy: {
      '/api/chat': {
        target: 'http://127.0.0.1:11434',
        changeOrigin: true,
        secure: false,
        timeout: 300000,
        configure: (proxy, options) => {
          proxy.on('error', (err, req, res) => {
            console.error('[Proxy Error /api/chat]:', err);
          });
          proxy.on('proxyReq', (proxyReq, req, res) => {
            proxyReq.removeHeader('Origin');
            proxyReq.removeHeader('origin');
            proxyReq.removeHeader('Referer');
            proxyReq.removeHeader('referer');
          });
        }
      },
      '/api/tags': {
        target: 'http://127.0.0.1:11434',
        changeOrigin: true,
        secure: false,
        configure: (proxy, options) => {
          proxy.on('error', (err, req, res) => {
            console.error('[Proxy Error /api/tags]:', err);
          });
          proxy.on('proxyReq', (proxyReq, req, res) => {
            proxyReq.removeHeader('Origin');
            proxyReq.removeHeader('origin');
            proxyReq.removeHeader('Referer');
            proxyReq.removeHeader('referer');
          });
        }
      }
    }
  }
  };
})
