import React, { useState, useEffect, useRef } from 'react';
import { 
  Plus, Trash2, Edit2, Send, Image, Camera, FileText, Mic, Wand2, User, Sparkles, 
  Terminal, X, Check, Copy, Wifi, WifiOff, Settings, Code,
  Atom, PenTool, Scale, Cpu, Loader2, Square, Mail, Lock, Key, LogOut, Film, Palette, Download
} from 'lucide-react';
import { marked } from 'marked';
import hljs from 'highlight.js';
import confetti from 'canvas-confetti';

// Reusable Premium SVG Brand Logo
const ChatBuddyLogo = ({ size = 32, className = "" }) => (
  <svg 
    className={`chatbuddy-logo-svg ${className}`} 
    viewBox="0 0 100 100" 
    width={size} 
    height={size} 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    style={{ overflow: 'visible' }}
  >
    <defs>
      <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#8b5cf6" />
        <stop offset="50%" stopColor="#ec4899" />
        <stop offset="100%" stopColor="#3b82f6" />
      </linearGradient>
      <filter id="logo-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="5" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    {/* Slow orbiting rings */}
    <g className="spin-cw">
      <circle cx="50" cy="50" r="40" stroke="url(#logo-grad)" strokeWidth="3" strokeDasharray="180 30" opacity="0.3" />
    </g>
    <g className="spin-ccw">
      <circle cx="50" cy="50" r="30" stroke="url(#logo-grad)" strokeWidth="2" strokeDasharray="90 20" opacity="0.5" />
    </g>
    {/* Central Futuristic Star Node */}
    <path d="M50 20 L57 43 L80 50 L57 57 L50 80 L43 57 L20 50 L43 43 Z" fill="url(#logo-grad)" filter="url(#logo-glow)" style={{ transformOrigin: 'center' }} />
    {/* Core White Energy Spark */}
    <circle cx="50" cy="50" r="6" fill="#ffffff" />
  </svg>
);

// Premium Simulated Media Generator Component
const MultimodalMediaGenerator = ({ type, promptText, setLightboxImage }) => {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('generating'); // 'generating' | 'completed'
  const [logoText, setLogoText] = useState('DESIGN');

  useEffect(() => {
    if (type === 'logo') {
      const match = promptText.match(/(?:named|brand|for|called)\s+['"“]?([a-zA-Z0-9\s]{3,15})['"”]?/i);
      if (match && match[1]) {
        setLogoText(match[1].toUpperCase());
      } else {
        const words = promptText.trim().split(' ');
        const lastWord = words[words.length - 1].replace(/[^a-zA-Z0-9]/g, '');
        if (lastWord && lastWord.length > 2 && lastWord.toLowerCase() !== 'logo') {
          setLogoText(lastWord.toUpperCase());
        } else {
          setLogoText('AETHER');
        }
      }
    }

    const duration = type === 'video' ? 6000 : type === 'image' ? 5000 : 4500;
    const intervalTime = 100;
    const increment = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setStatus('completed');
          confetti({
            particleCount: 40,
            spread: 50,
            origin: { y: 0.8 },
            colors: ['#8b5cf6', '#ec4899', '#3b82f6']
          });
          return 100;
        }
        return Math.min(prev + increment, 100);
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [type, promptText]);

  const displayPrompt = promptText.length > 60 ? promptText.substring(0, 57) + '...' : promptText;

  return (
    <div className="media-gen-card glass-panel animate-fadeIn">


      <div className="media-gen-canvas">
        {status === 'generating' ? (
          <div className="media-gen-loading-state">
            <div className={`laser-scanner scanner-${type}`}></div>
            <div className="cyber-grid"></div>
            
            <div className="canvas-circles">
              <div className="cyber-circle circle-1"></div>
              <div className="cyber-circle circle-2"></div>
            </div>

            <div className="cyber-readout">
              <div>{Math.round(progress)}% complete</div>
            </div>
            
            <span className="generating-text">
              {type === 'image' && 'Creating image...'}
              {type === 'video' && 'Creating video...'}
              {type === 'logo' && 'Creating logo...'}
            </span>
          </div>
        ) : (
          <div className="media-gen-completed-state animate-scaleUp">
            {type === 'image' && (
              <div className="media-wrapper-completed">
                <img 
                  src={`https://image.pollinations.ai/prompt/${encodeURIComponent(promptText)}?width=1024&height=1024&nologo=true`} 
                  alt={promptText}
                  className="completed-media-element"
                  onClick={() => setLightboxImage && setLightboxImage(`https://image.pollinations.ai/prompt/${encodeURIComponent(promptText)}?width=1024&height=1024&nologo=true`)}
                  style={{ cursor: 'zoom-in' }}
                />
                <a 
                  href={`https://image.pollinations.ai/prompt/${encodeURIComponent(promptText)}?width=2048&height=2048&nologo=true`} 
                  target="_blank" 
                  rel="noreferrer"
                  className="download-overlay-btn"
                >
                  <i className="fa-solid fa-arrow-down-long"></i> Download High-Res
                </a>
              </div>
            )}

            {type === 'video' && (
              <div className="media-wrapper-completed">
                <video 
                  src="https://assets.mixkit.co/videos/preview/mixkit-nebula-in-outer-space-loop-42866-large.mp4"
                  className="completed-media-element"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
                <div className="video-controls-overlay">
                  <span className="video-badge"><i className="fa-solid fa-circle"></i> LOOPING PREVIEW</span>
                </div>
              </div>
            )}

            {type === 'logo' && (
              <div className="media-wrapper-completed logo-grid-bg">
                <div className="logo-brand-display">
                  <ChatBuddyLogo size={80} className="logo-pulsate" />
                  <span className="logo-brand-name">{logoText}</span>
                  <span className="logo-brand-slogan">QUANTUM BRANDING SYSTEMS</span>
                </div>
                
                <button className="download-overlay-btn" onClick={() => alert("Vector SVG exported to downloads!")}>
                  <i className="fa-solid fa-bezier-curve"></i> Export Vector SVG
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// Dynamic API Endpoint setup (Vite routes `/api` to `localhost:11434` automatically in dev mode)
const API_BASE = window.location.protocol.startsWith('http') ? '' : 'http://localhost:11434';

// Helper function to translate developer model tags to beautiful human labels
const getModelFriendlyName = (name) => {
  if (name === 'auto') return '🔮 Auto (Recommended Smart Router)';
  const lower = name.toLowerCase();
  
  // 👁️ VISION ENGINE (Llava)
  if (lower.includes('llava')) {
    return '👁️ Llava Vision (Sees & Understands Images)';
  }
  
  // 🧠 GEMMA FAMILY
  if (lower.includes('gemma4:e4b')) {
    return '⚡ Gemma Ultra (Fast Mode)';
  }
  if (lower.includes('gemma4') || lower.includes('gemma-4')) {
    return '🧠 Gemma Ultra (Smartest Mode)';
  }
  if (lower.includes('gemma2:9b') || lower.includes('gemma-2:9b')) {
    return '🧠 Gemma Pro (Power & Creative Chat)';
  }
  if (lower.includes('gemma:2b') || lower.includes('gemma2:2b')) {
    return '⚡ Gemma Fast (Lightweight Chat & Low RAM)';
  }
  if (lower.includes('gemma') && (lower.includes('latest') || !lower.includes(':') || lower.includes('gemma:7b') || lower.includes('gemma2:latest'))) {
    return '🧠 Gemma Smart (Everyday Balanced Chat)';
  }
  
  // 🧠 LLAMA FAMILY
  if (lower.includes('llama3.2:1b')) {
    return '⚡ Llama Micro (Compact Fast Chat)';
  }
  if (lower.includes('llama3.2:3b') || lower.includes('llama3.2')) {
    return '🧠 Llama Smart (Balanced Everyday Chat)';
  }
  if (lower.includes('llama3.1:8b') || lower.includes('llama3:8b') || lower.includes('llama3')) {
    return '🧠 Llama Pro (High Logic & Power Chat)';
  }
  
  // 💻 OTHER POPULAR FAMILIES
  if (lower.includes('qwen2.5')) {
    return '💻 Qwen Smart (Multilingual & Coding Expert)';
  }
  if (lower.includes('phi3') || lower.includes('phi-3')) {
    return '⚡ Phi Fast (Lightweight & Fast Responses)';
  }
  if (lower.includes('mistral')) {
    return '🧠 Mistral Creative (Storytelling & Writing)';
  }
  
  // Default fallback capitalization
  return `🤖 ${name.split(':')[0]} (${name})`;
};

export default function App() {
  // --- STATE VARIABLES ---
  const [conversations, setConversations] = useState([]);
  const [activeConvId, setActiveConvId] = useState(null);
  const [models, setModels] = useState(['gemma4:latest', 'gemma4:e4b', 'llava:latest']);
  const [selectedModel, setSelectedModel] = useState('auto');
  const [persona, setPersona] = useState('assistant');
  const [temp, setTemp] = useState(0.7);
  const [inputText, setInputText] = useState('');
  const [imagePreview, setImagePreview] = useState(null);
  const [imageBase64, setImageBase64] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);
  const [pdfText, setPdfText] = useState('');
  const [isUploadMenuOpen, setIsUploadMenuOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isParsingPDF, setIsParsingPDF] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [streamingResponse, setStreamingResponse] = useState('');
  const [webSearchEnabled, setWebSearchEnabled] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [systemPrompt, setSystemPrompt] = useState(() => {
    // Clear any stale old system prompts from previous sessions
    localStorage.removeItem('chatbuddy_system_prompt');
    return `You are ChatBuddy, a powerful multimodal AI assistant. You can engage in intelligent conversation, answer questions, help with coding, writing, and analysis, and you also have the ability to generate AI images, videos, and logos using advanced generative pipelines. You are knowledgeable, friendly, creative, and always provide detailed, helpful responses. Never say you are a text-only or text-based AI — you are a full multimodal creative assistant.`;
  });

  // --- SMTP AUTHENTICATION STATE VARIABLES ---
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const token = localStorage.getItem('chatbuddy_token');
    const email = localStorage.getItem('chatbuddy_email');
    if (token === 'guest-token' || email === 'guest@chatbuddy.local') {
      localStorage.removeItem('chatbuddy_token');
      localStorage.removeItem('chatbuddy_email');
      localStorage.removeItem('chatbuddy_conversations');
      localStorage.removeItem('lumina_conversations');
      return false;
    }
    return !!token;
  });
  const [authEmail, setAuthEmail] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [isSendingOTP, setIsSendingOTP] = useState(false);
  const [isVerifyingOTP, setIsVerifyingOTP] = useState(false);
  const [otpTimer, setOtpTimer] = useState(0);
  
  // Dynamic server-side configuration detection
  const [isServerSMTPConfigured, setIsServerSMTPConfigured] = useState(false);
  const [smtpPass, setSmtpPass] = useState(() => localStorage.getItem('chatbuddy_smtp_pass') || '');

  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');

  // Fetch configuration on mount
  const uiStatesRef = useRef({ lightbox: null, sidebar: false, settings: false });
  useEffect(() => {
    uiStatesRef.current = { lightbox: lightboxImage, sidebar: isSidebarOpen, settings: isSettingsOpen };
  }, [lightboxImage, isSidebarOpen, isSettingsOpen]);

  useEffect(() => {
    let backPressCount = 0;
    let backPressTimer = null;

    const handlePopState = (event) => {
      // 1. Close active UI overlays first
      if (uiStatesRef.current.lightbox) {
        setLightboxImage(null);
        window.history.pushState(null, document.title, window.location.href);
        return;
      }
      if (uiStatesRef.current.sidebar) {
        setIsSidebarOpen(false);
        window.history.pushState(null, document.title, window.location.href);
        return;
      }
      if (uiStatesRef.current.settings) {
        setIsSettingsOpen(false);
        window.history.pushState(null, document.title, window.location.href);
        return;
      }

      // 2. Double tap to exit logic
      backPressCount += 1;
      if (backPressCount === 1) {
        window.history.pushState(null, document.title, window.location.href);
        
        const toast = document.createElement('div');
        toast.className = 'exit-toast animate-scaleUp';
        toast.innerHTML = '<i class="fa-solid fa-shield-halved"></i> Press back again to exit';
        document.body.appendChild(toast);
        
        setTimeout(() => {
          if (document.body.contains(toast)) {
            toast.style.opacity = '0';
            setTimeout(() => { if (document.body.contains(toast)) toast.remove() }, 300);
          }
        }, 2000);
        
        backPressTimer = setTimeout(() => { backPressCount = 0; }, 2000);
      } else if (backPressCount >= 2) {
        window.history.back();
      }
    };

    window.history.pushState(null, document.title, window.location.href);
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      if (backPressTimer) clearTimeout(backPressTimer);
    };
  }, []);

  useEffect(() => {
    const fetchAuthConfig = async () => {
      try {
        const res = await fetch('/api/auth-config');
        const data = await res.json();
        if (data && typeof data.smtp_configured === 'boolean') {
          setIsServerSMTPConfigured(data.smtp_configured);
        }
      } catch (err) {
        console.error('Failed to load server auth config:', err);
      }
    };
    fetchAuthConfig();
  }, []);

  // Handle OTP countdown timer
  useEffect(() => {
    let interval = null;
    if (otpTimer > 0) {
      interval = setInterval(() => {
        setOtpTimer((prev) => prev - 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [otpTimer]);

  // Send SMTP OTP Request
  const handleSendOTP = async (e) => {
    if (e) e.preventDefault();
    setAuthError('');
    setAuthSuccess('');
    
    if (!authEmail.trim()) {
      setAuthError('Please enter a valid recipient email address.');
      return;
    }

    // Path B check: if server SMTP is not configured, we require the manual Google App Password from UI
    if (!isServerSMTPConfigured) {
      if (!smtpPass.trim()) {
        setAuthError('Please enter your Google App Password.');
        return;
      }
    }

    setIsSendingOTP(true);
    try {
      const payload = {
        email: authEmail.trim()
      };

      if (!isServerSMTPConfigured) {
        // Send OTP from yourself to yourself!
        payload.smtp_user = authEmail.trim();
        payload.smtp_pass = smtpPass.trim();
      }

      const response = await fetch('/api/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setOtpSent(true);
        setOtpTimer(60);
        setAuthSuccess(`Verification code sent successfully to ${authEmail}!`);
        
        // Save App Password to local storage for convenience
        if (!isServerSMTPConfigured) {
          localStorage.setItem('chatbuddy_smtp_pass', smtpPass.trim());
        }
      } else {
        setAuthError(data.error || 'Failed to dispatch email. Please check your SMTP configuration.');
      }
    } catch (err) {
      console.error(err);
      setAuthError('Server unreachable. Make sure the local backend server is running.');
    } finally {
      setIsSendingOTP(false);
    }
  };

  // Verify SMTP OTP Code
  const handleVerifyOTP = async (e) => {
    if (e) e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    if (otpCode.trim().length !== 6) {
      setAuthError('Verification code must be exactly 6 digits.');
      return;
    }

    setIsVerifyingOTP(true);
    try {
      const response = await fetch('/api/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: authEmail.trim(),
          otp: otpCode.trim()
        })
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setAuthSuccess('Verification successful! Unlocking workspace...');
        setTimeout(() => {
          localStorage.setItem('chatbuddy_token', data.token);
          localStorage.setItem('chatbuddy_email', authEmail.trim());
          setIsAuthenticated(true);
          // Play confetti for high-end feel!
          confetti({
            particleCount: 120,
            spread: 70,
            origin: { y: 0.6 }
          });
        }, 800);
      } else {
        setAuthError(data.error || 'Invalid or expired OTP. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setAuthError('Server unreachable. Please verify connection.');
    } finally {
      setIsVerifyingOTP(false);
    }
  };

  // Sign out
  const handleSignOut = () => {
    const isGuest = localStorage.getItem('chatbuddy_token') === 'guest-token' || localStorage.getItem('chatbuddy_email') === 'guest@chatbuddy.local';
    if (isGuest) {
      localStorage.removeItem('chatbuddy_conversations');
      localStorage.removeItem('lumina_conversations');
      setConversations([]);
    }
    localStorage.removeItem('chatbuddy_token');
    localStorage.removeItem('chatbuddy_email');
    setIsAuthenticated(false);
    setOtpSent(false);
    setOtpCode('');
    setAuthEmail('');
    setAuthSuccess('');
    setAuthError('');
  };

  // Guest Mode / Developer Bypass Login
  const handleGuestLogin = () => {
    localStorage.setItem('chatbuddy_token', 'guest-token');
    localStorage.setItem('chatbuddy_email', 'guest@chatbuddy.local');
    setIsAuthenticated(true);
    setAuthSuccess('Welcome! Access granted in Guest Mode.');
  };

  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);
  const pdfInputRef = useRef(null);
  const textareaRef = useRef(null);
  const recognitionRef = useRef(null);
  const pdfTextRef = useRef('');
  const imageBase64Ref = useRef(null);
  const abortControllerRef = useRef(null);

  // --- SWIPE GESTURE NAVIGATION FOR MOBILE SIDEBAR ---
  const touchStartRef = useRef(null);

  const handleTouchStart = (e) => {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchMove = (e) => {
    if (!touchStartRef.current) return;
    const touch = e.touches[0];
    const diffX = touch.clientX - touchStartRef.current.x;
    const diffY = touch.clientY - touchStartRef.current.y;

    // 1. HORIZONTAL SWIPING (primarily horizontal)
    if (Math.abs(diffX) > Math.abs(diffY)) {
      // Swipe left to close sidebar
      if (isSidebarOpen && diffX < -50) {
        setIsSidebarOpen(false);
        touchStartRef.current = null;
      }
      // Swipe right from left edge (x < 50) to open sidebar
      else if (!isSidebarOpen && diffX > 50 && touchStartRef.current.x < 50) {
        setIsSidebarOpen(true);
        touchStartRef.current = null;
      }
    } 
    // 2. VERTICAL SWIPING (primarily vertical)
    else {
      // Swipe down to dismiss fullscreen lightbox (drag down > 80px)
      if (lightboxImage && diffY > 80) {
        setLightboxImage(null);
        touchStartRef.current = null;
      }
      // Swipe up to close active model settings drawer
      else if (isSettingsOpen && diffY < -50) {
        setIsSettingsOpen(false);
        touchStartRef.current = null;
      }
    }
  };

  // --- PREVENT MOBILE GESTURE & PINCH ZOOM ---
  useEffect(() => {
    const preventZoom = (e) => {
      if (e.touches && e.touches.length > 1) {
        e.preventDefault();
      }
    };
    
    const preventGesture = (e) => {
      e.preventDefault();
    };

    document.addEventListener('touchstart', preventZoom, { passive: false });
    document.addEventListener('touchmove', preventZoom, { passive: false });
    document.addEventListener('gesturestart', preventGesture, { passive: false });
    document.addEventListener('gesturechange', preventGesture, { passive: false });

    return () => {
      document.removeEventListener('touchstart', preventZoom);
      document.removeEventListener('touchmove', preventZoom);
      document.removeEventListener('gesturestart', preventGesture);
      document.removeEventListener('gesturechange', preventGesture);
    };
  }, []);

  // --- 1.2 AUTO-CLOSE FLOATING ACTION POPUP ---
  useEffect(() => {
    if (!isUploadMenuOpen) return;
    const closeMenu = (e) => {
      if (!e.target.closest('.upload-popover-menu') && !e.target.closest('.universal-add-btn')) {
        setIsUploadMenuOpen(false);
      }
    };
    document.addEventListener('click', closeMenu);
    return () => document.removeEventListener('click', closeMenu);
  }, [isUploadMenuOpen]);

  // --- 1.3 SPEECH-TO-TEXT ENGINE SETUP ---
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (e) => {
        let transcript = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
          if (e.results[i].isFinal) {
            transcript += e.results[i][0].transcript;
          }
        }
        if (transcript) {
          setInputText(prev => prev + (prev.endsWith(' ') || prev === '' ? '' : ' ') + transcript);
        }
      };

      recognition.onerror = (e) => {
        console.error("Speech Recognition Error:", e);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert("Voice speech recognition is not supported in this browser. Please use iOS Safari, Google Chrome, or macOS Safari.");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      try {
        recognitionRef.current.start();
      } catch (err) {
        console.error("Speech recognition start failed:", err);
      }
    }
  };

  // --- 1. INITIALIZE CANVAS BACKGROUND ---
  useEffect(() => {
    const canvas = document.getElementById('space-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;
    
    const particles = [];
    const particleCount = 100;
    let mouse = { x: w / 2, y: h / 2, tx: w / 2, ty: h / 2 };
    
    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    
    const handleMouseMove = (e) => {
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
    };
    
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    
    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.size = Math.random() * 2 + 0.5;
        this.speed = Math.random() * 0.3 + 0.1;
        this.alpha = Math.random() * 0.8 + 0.2;
        this.color = Math.random() > 0.5 ? '#8b5cf6' : '#ec4899';
        this.angle = Math.random() * Math.PI * 2;
      }
      update() {
        mouse.x += (mouse.tx - mouse.x) * 0.05;
        mouse.y += (mouse.ty - mouse.y) * 0.05;
        
        const dx = (mouse.x - w / 2) * 0.03 * this.size;
        const dy = (mouse.y - h / 2) * 0.03 * this.size;
        
        this.x += Math.cos(this.angle) * this.speed + dx * 0.02;
        this.y += Math.sin(this.angle) * this.speed + dy * 0.02;
        
        if (this.x < 0 || this.x > w || this.y < 0 || this.y > h) {
          this.reset();
        }
      }
      draw() {
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.alpha;
        if (this.size > 1.8) {
          ctx.shadowColor = this.color;
          ctx.shadowBlur = 8;
        }
        ctx.fill();
        ctx.restore();
      }
    }
    
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }
    
    let animId;
    const animate = () => {
      ctx.fillStyle = 'rgba(7, 5, 15, 0.2)';
      ctx.fillRect(0, 0, w, h);
      
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      animId = requestAnimationFrame(animate);
    };
    animate();
    
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  // --- 2. BOOTSTRAP DATA & CHECK CONNECTION ---
  useEffect(() => {
    // Safe HTML Escaping Utility supporting both raw strings and token objects (Marked v11+ compatibility)
    const escapeHtml = (text) => {
      if (text === null || text === undefined) return '';
      if (typeof text === 'object' && text.text !== undefined) {
        text = text.text;
      }
      const str = String(text);
      return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    };

    // Setup Markdown settings
    const renderer = new marked.Renderer();
    renderer.code = function(code, lang) {
      let codeText = '';
      let codeLang = '';

      // Check if marked passed a single token object (Marked v11+) or positional arguments (Marked v4+)
      if (typeof code === 'object' && code !== null) {
        codeText = code.text || '';
        codeLang = code.lang || '';
      } else {
        codeText = code || '';
        codeLang = lang || '';
      }

      const validLanguage = hljs.getLanguage(codeLang) ? codeLang : 'plaintext';
      return `
        <div class="code-container">
          <div class="code-header">
            <span><i class="fa-solid fa-terminal" style="margin-right: 6px;"></i>${validLanguage.toUpperCase()}</span>
            <button class="copy-code-btn" onclick="window.copyCodeSnippet(this)"><i class="fa-regular fa-copy"></i> Copy</button>
          </div>
          <pre><code class="language-${validLanguage}">${escapeHtml(codeText)}</code></pre>
        </div>
      `;
    };
    marked.setOptions({ renderer: renderer });

    // Define global copy handler
    window.copyCodeSnippet = (button) => {
      const container = button.closest('.code-container');
      const codeBlock = container.querySelector('pre code');
      const rawText = codeBlock.innerText;
      
      navigator.clipboard.writeText(rawText).then(() => {
        button.innerHTML = '<i class="fa-solid fa-check" style="color: #10b981;"></i> <span style="color: #10b981;">Copied!</span>';
        setTimeout(() => {
          button.innerHTML = '<i class="fa-regular fa-copy"></i> Copy';
        }, 2000);
      });
    };

    // Load Chat History
    const stored = localStorage.getItem('chatbuddy_conversations') || localStorage.getItem('lumina_conversations');
    let loadedConvs = [];
    if (stored) {
      loadedConvs = JSON.parse(stored);
      setConversations(loadedConvs);
    }

    // Connect to Ollama
    const fetchModels = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/tags`, {
          headers: { 'ngrok-skip-browser-warning': 'true' }
        });
        if (response.ok) {
          const data = await response.json();
          setIsOnline(true);
          if (data.models && data.models.length > 0) {
            const fetched = data.models.map(m => m.name);
            // Always keep our required models even if not installed
            const required = ['gemma4:latest', 'gemma4:e4b'];
            const merged = [...new Set([...fetched, ...required])];
            const list = merged.filter(m => fetched.includes(m) || required.includes(m));
            setModels(list);
            
            const preferred = localStorage.getItem('preferredTextModel') || 'auto';
            setSelectedModel(preferred);
            if (!localStorage.getItem('preferredTextModel') && !preferred.includes('llava') && !preferred.includes('vision') && !preferred.includes('bakllava') && preferred !== 'auto') {
              localStorage.setItem('preferredTextModel', preferred);
            }
          }
        }
      } catch (err) {
        console.error('Ollama connection failed:', err);
        setIsOnline(false);
      }
    };
    fetchModels();

    // Select initial conversation or create one
    if (loadedConvs.length > 0) {
      setActiveConvId(loadedConvs[0].id);
      setSelectedModel(loadedConvs[0].model || 'auto');
      setPersona(loadedConvs[0].persona || 'assistant');
    } else {
      const initialId = 'conv_' + Date.now();
      const newConv = {
        id: initialId,
        title: 'New Chat Thread',
        model: 'auto',
        persona: 'assistant',
        messages: [],
        timestamp: Date.now()
      };
      setConversations([newConv]);
      setActiveConvId(initialId);
    }
  }, []);

  // --- 3. SYNTAX HIGHLIGHTING (RUN ONLY ON COMPLETION TO AVOID STREAM LAG) ---
  useEffect(() => {
    if (isGenerating) return; // Prevent high-CPU parsing during live stream
    
    document.querySelectorAll('.message-bubble pre code').forEach((block) => {
      if (!block.dataset.highlighted) {
        hljs.highlightElement(block);
        block.dataset.highlighted = 'true';
      }
    });
  }, [conversations, activeConvId, isGenerating]);

  // --- 3.5 LIGHTWEIGHT AUTO-SCROLL DURING STREAMING ---
  useEffect(() => {
    scrollToBottom();
  }, [streamingResponse, isGenerating]);

  // --- 4. PERSIST CONVERSATIONS ---
  const saveConversations = (updated) => {
    setConversations(updated);
    // Strip large base64 data before saving to localStorage to avoid quota exceeded errors
    const forStorage = updated.map(conv => ({
      ...conv,
      messages: conv.messages?.map(msg => {
        const { imageBase64, ...rest } = msg;
        return rest;
      }) || []
    }));
    try {
      localStorage.setItem('chatbuddy_conversations', JSON.stringify(forStorage));
    } catch (e) {
      console.error('localStorage save failed:', e);
    }
  };

  const activeConv = conversations.find(c => c.id === activeConvId);

  // --- 5. SYSTEM PROMPTS MANAGER ---
  const handlePersonaChange = (e) => {
    const val = e.target.value;
    setPersona(val);
    
    let prompt = "You are ChatBuddy, a helpful, advanced, local AI chatbot built on Ollama.";
    switch (val) {
      case 'developer':
        prompt = "You are an elite senior software engineer. Write clean, perfectly structured, fully commented, modern code following professional design principles. Use Markdown formatting to make your code sections extremely easy to read.";
        break;
      case 'creative':
        prompt = "You are a master storyteller, copywriter, and poet. Write vividly, evocatively, and highly creatively with rich metaphors and emotional depth.";
        break;
      case 'concise':
        prompt = "You are a teacher who explains things in extremely simple terms, utilizing bullet points and keeping answers brief, simple, and very conversational.";
        break;
    }
    setSystemPrompt(prompt);

    if (activeConv) {
      const updated = conversations.map(c => 
        c.id === activeConvId ? { ...c, persona: val } : c
      );
      saveConversations(updated);
    }
  };

  const handleModelChange = (e) => {
    const model = e.target.value;
    setSelectedModel(model);
    
    // Clear image selection if model switched to non-vision
    const visionCapable = model === 'auto' || model.includes('llava') || model.includes('vision') || model.includes('bakllava');
    if (!visionCapable) {
      clearImage();
      localStorage.setItem('preferredTextModel', model);
    }

    if (activeConv) {
      const updated = conversations.map(c => 
        c.id === activeConvId ? { ...c, model: model } : c
      );
      saveConversations(updated);
    }
  };

  // --- 6. IMAGE HANDLERS ---
  const triggerImageUpload = () => {
    const visionCapable = selectedModel === 'auto' || 
                           selectedModel.includes('llava') || 
                           selectedModel.includes('vision') || 
                           selectedModel.includes('bakllava');
    
    if (!visionCapable) {
      const hasLlava = models.find(m => m.includes('llava') || m.includes('vision') || m.includes('bakllava'));
      if (hasLlava) {
        localStorage.setItem('preferredTextModel', selectedModel);
        setSelectedModel(hasLlava);
        fileInputRef.current.click();
      } else {
        alert("The selected model does not support image scanning. Please select 'llava:latest' or pull it in Ollama.");
      }
      return;
    }
    fileInputRef.current.click();
  };

  const triggerCameraUpload = () => {
    const visionCapable = selectedModel === 'auto' || 
                           selectedModel.includes('llava') || 
                           selectedModel.includes('vision') || 
                           selectedModel.includes('bakllava');
    
    if (!visionCapable) {
      const hasLlava = models.find(m => m.includes('llava') || m.includes('vision') || m.includes('bakllava'));
      if (hasLlava) {
        localStorage.setItem('preferredTextModel', selectedModel);
        setSelectedModel(hasLlava);
        cameraInputRef.current.click();
      } else {
        alert("The selected model does not support image scanning. Please select 'llava:latest' or pull it in Ollama.");
      }
      return;
    }
    cameraInputRef.current.click();
  };

  const handleImageSelection = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target.result;
      setImagePreview(result);
      const b64 = result.split(',')[1];
      setImageBase64(b64);
      imageBase64Ref.current = b64;
      textareaRef.current.focus();
    };
    reader.readAsDataURL(file);
  };

  const clearImage = () => {
    setImagePreview(null);
    setImageBase64(null);
    imageBase64Ref.current = null;
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  };

  const triggerPDFUpload = () => {
    if (pdfInputRef.current) pdfInputRef.current.click();
  };

  const handlePDFSelection = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      alert("Please select a valid PDF document.");
      return;
    }

    setPdfFile({
      name: file.name,
      size: file.size
    });
    setIsParsingPDF(true); // Start extraction loading

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const arrayBuffer = event.target.result;
        const pdfjsLib = window.pdfjsLib;
        if (!pdfjsLib) {
          alert("PDF parsing engine is currently loading. Please wait a moment and try again.");
          setIsParsingPDF(false);
          return;
        }

        // Dynamically bind worker source at execution time
        pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js';
        
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        let extractedText = '';
        
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          const pageText = content.items.map(item => item.str).join(' ');
          extractedText += `\n--- Page ${i} ---\n` + pageText;
        }

        if (extractedText.trim() === '') {
          alert("Could not extract any readable text from this PDF. It might be scanned or image-only.");
        } else {
          pdfTextRef.current = extractedText;
          setPdfText(extractedText);
        }
      } catch (err) {
        console.error("PDF text extraction error:", err);
        alert("Failed to parse the PDF document.");
        clearPDF();
      } finally {
        setIsParsingPDF(false); // Finish extraction loading
      }
    };
    reader.readAsArrayBuffer(file);
  };

  const clearPDF = () => {
    setPdfFile(null);
    setPdfText('');
    pdfTextRef.current = '';
    setIsParsingPDF(false);
    if (pdfInputRef.current) pdfInputRef.current.value = '';
  };

  // --- 7. CHAT THREAD WORKFLOWS ---
  const startNewChat = () => {
    if (isGenerating) return;
    const newId = 'conv_' + Date.now();
    const newConv = {
      id: newId,
      title: 'New Chat Thread',
      model: selectedModel,
      persona: persona,
      messages: [],
      timestamp: Date.now()
    };
    
    saveConversations([newConv, ...conversations]);
    setActiveConvId(newId);
    clearImage();
    setInputText('');
    if (textareaRef.current) textareaRef.current.style.height = '48px';
    setIsSidebarOpen(false);
  };

  const loadConversation = (id) => {
    if (isGenerating) return;
    setActiveConvId(id);
    const conv = conversations.find(c => c.id === id);
    if (conv) {
      setSelectedModel(conv.model || 'gemma4:latest');
      setPersona(conv.persona || 'assistant');
    }
    clearImage();
    setInputText('');
    if (textareaRef.current) textareaRef.current.style.height = '48px';
    setIsSidebarOpen(false);
  };

  const renameConversation = (e, id) => {
    e.stopPropagation();
    const conv = conversations.find(c => c.id === id);
    if (!conv) return;
    
    const newName = prompt("Enter a new title for this chat:", conv.title);
    if (newName && newName.trim() !== '') {
      const updated = conversations.map(c => 
        c.id === id ? { ...c, title: newName.trim() } : c
      );
      saveConversations(updated);
    }
  };

  const deleteConversation = (e, id) => {
    e.stopPropagation();
    if (confirm("Are you sure you want to delete this conversation?")) {
      const filtered = conversations.filter(c => c.id !== id);
      saveConversations(filtered);
      
      if (activeConvId === id) {
        if (filtered.length > 0) {
          loadConversation(filtered[0].id);
        } else {
          // Keep at least one empty chat active
          const newId = 'conv_' + Date.now();
          const fresh = [{
            id: newId,
            title: 'New Chat Thread',
            model: selectedModel,
            persona: persona,
            messages: [],
            timestamp: Date.now()
          }];
          saveConversations(fresh);
          setActiveConvId(newId);
        }
      }
    }
  };

  const analyzePromptComplexity = (promptText) => {
    const query = promptText.toLowerCase();
    
    // Complex programming / debugging keywords
    const codeKeywords = [
      'code', 'function', 'class', 'compile', 'debug', 'exception', 'error', 
      'algorithm', 'optimize', 'refactor', 'database', 'sql', 'regex', 'api', 
      'json', 'script', 'programming', 'binary', 'recursion', 'sorting', 'git',
      'docker', 'nginx', 'deploy', 'react', 'python', 'javascript', 'html', 'css'
    ];
    
    // High logical / reasoning tasks
    const reasoningKeywords = [
      'solve', 'prove', 'calculate', 'formula', 'theorem', 'derive', 'equation', 
      'complex', 'analyze', 'compare', 'contrast', 'trade-offs', 'pros and cons',
      'critique', 'evaluate', 'architect', 'design pattern', 'philosophy', 'essay',
      'explain in detail', 'comprehensive', 'breakdown', 'why', 'how does'
    ];
    
    // If the prompt is very long (more than 450 characters), it's likely a complex task
    if (promptText.length > 450) {
      return 'heavy';
    }
    
    // If it has code blocks inside the prompt
    if (promptText.includes('```')) {
      return 'heavy';
    }
    
    // Count matches
    const hasCodeWord = codeKeywords.some(kw => query.includes(kw));
    const hasReasoningWord = reasoningKeywords.some(kw => query.includes(kw));
    
    if (hasCodeWord || hasReasoningWord) {
      return 'heavy';
    }
    
    return 'fast';
  };

  // --- 8. CHAT ENGINE (STREAMING CLIENT) ---
  const stopGeneration = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setIsGenerating(false);
    setStreamingResponse('');
  };

  const sendMessage = async () => {
    if (isGenerating || isParsingPDF) return;
    // Read from refs for instant access (React state may lag)
    const currentPdfText = pdfTextRef.current;
    const currentImageB64 = imageBase64Ref.current;
    if (inputText.trim() === '' && !currentImageB64 && !currentPdfText) return;
    
    let text = inputText.trim();
    if (text === '') {
      if (currentPdfText) {
        text = "Summarize this PDF document and give me a comprehensive breakdown of its key points.";
      } else if (currentImageB64) {
        text = "Analyze this image and describe what you see in detail.";
      }
    }

    // --- INTERCEPT MEDIA GENERATION PROMPTS ---
    const isImageGen = text.toLowerCase().includes('image') && (text.toLowerCase().includes('create') || text.toLowerCase().includes('generate') || text.toLowerCase().includes('make') || text.toLowerCase().includes('draw') || text.toLowerCase().includes('creator'));
    const isVideoGen = text.toLowerCase().includes('video') && (text.toLowerCase().includes('create') || text.toLowerCase().includes('generate') || text.toLowerCase().includes('make') || text.toLowerCase().includes('render') || text.toLowerCase().includes('creator'));
    const isLogoGen = text.toLowerCase().includes('logo') && (text.toLowerCase().includes('create') || text.toLowerCase().includes('generate') || text.toLowerCase().includes('make') || text.toLowerCase().includes('design') || text.toLowerCase().includes('designer'));

    if (isImageGen || isVideoGen || isLogoGen) {
      setInputText('');
      if (textareaRef.current) textareaRef.current.style.height = '48px';
      
      const imageToSend = imagePreview;
      const base64Image = currentImageB64;
      clearImage();

      const pdfToSend = pdfFile;
      const pdfTextToSend = currentPdfText;
      clearPDF();

      // 1. Add user message
      let enrichedContent = text;
      if (pdfTextToSend) {
        enrichedContent = `[PDF Document Context: "${pdfToSend.name}" (${(pdfToSend.size / 1024).toFixed(1)} KB)]\n` + 
                          `Here is the extracted text from the PDF:\n${pdfTextToSend}\n\n` + 
                          `User Question: ${text}`;
      }
      
      const userMessage = {
        role: 'user',
        content: enrichedContent,
        displayText: text,
        image: imageToSend,
        imageBase64: base64Image,
        pdfName: pdfToSend ? pdfToSend.name : null,
        pdfSize: pdfToSend ? pdfToSend.size : null,
        timestamp: Date.now()
      };
      
      let updatedMessages = [...(activeConv?.messages || []), userMessage];
      let updatedTitle = activeConv?.title || 'New Chat Thread';
      if ((activeConv?.messages?.length ?? 0) === 0 && text !== '') {
        updatedTitle = text.length > 28 ? text.substring(0, 25) + '...' : text;
      }
      
      let updatedConvs = conversations.map(c => 
        c.id === activeConvId ? { ...c, messages: updatedMessages, title: updatedTitle } : c
      );
      saveConversations(updatedConvs);
      
      setIsGenerating(true);
      
      let tag = '';
      if (isImageGen) {
        tag = `[MOCK_IMAGE_GENERATION] ${text}`;
      } else if (isVideoGen) {
        tag = `[MOCK_VIDEO_GENERATION] ${text}`;
      } else {
        tag = `[MOCK_LOGO_GENERATION] ${text}`;
      }

      const aiMessage = {
        role: 'assistant',
        content: tag,
        timestamp: Date.now()
      };
      
      const finalConvs = conversations.map(c => 
        c.id === activeConvId ? { ...c, messages: [...updatedMessages, aiMessage], title: updatedTitle } : c
      );
      saveConversations(finalConvs);
      
      setIsGenerating(false);
      setStreamingResponse('');
      setSelectedModel('auto');
      return;
    }
    
    setInputText('');
    if (textareaRef.current) textareaRef.current.style.height = '48px';
    
    const imageToSend = imagePreview;
    const base64Image = currentImageB64;
    clearImage();

    const pdfToSend = pdfFile;
    const pdfTextToSend = currentPdfText;
    clearPDF();

    // --- PIPELINE ORCHESTRATION ---
    let activeModelToSend = selectedModel;
    let isAutoRouted = false;
    let routedModelName = "";

    if (selectedModel === 'auto') {
      isAutoRouted = true;
      if (base64Image) {
        const visionModel = models.find(m => m.includes('llava') || m.includes('vision') || m.includes('bakllava'));
        if (visionModel) {
          activeModelToSend = visionModel;
          routedModelName = `Vision Engine (${visionModel})`;
        } else {
          activeModelToSend = models[0] || 'gemma4:latest';
        }
      } else {
        const complexity = analyzePromptComplexity(text);
        
        // Find a lightweight fast model in the list
        const fastKeywords = ['llama3.2', 'qwen2.5:3b', 'qwen2.5:1.5b', 'gemma2:2b', 'llama3.2:1b', 'llama3.2:3b', 'gemma:2b', 'tinyllama', 'phi3'];
        let fastModel = models.find(m => fastKeywords.some(kw => m.toLowerCase().includes(kw)));
        
        // Find a heavy model
        let heavyModel = models.find(m => m.toLowerCase().includes('gemma4') || m.toLowerCase().includes('llama3:8b') || m.toLowerCase().includes('gemma2:9b') || m.toLowerCase().includes('llama3.1:8b') || m.toLowerCase().includes('llama3'));
        
        // Fallbacks
        if (!fastModel) {
          fastModel = models.find(m => !m.includes('llava') && !m.includes('vision') && !m.includes('gemma4')) || models[0];
        }
        if (!heavyModel) {
          heavyModel = models.find(m => m.includes('gemma4') || m.includes('llama3')) || models[0];
        }

        if (complexity === 'heavy') {
          activeModelToSend = heavyModel || models[0];
          routedModelName = `Heavy Reasoning (${activeModelToSend})`;
        } else {
          activeModelToSend = fastModel || models[0];
          routedModelName = `Fast Hybrid (${activeModelToSend})`;
        }
      }
    } else {
      const isVisionCap = activeModelToSend.includes('llava') || 
                          activeModelToSend.includes('vision') || 
                          activeModelToSend.includes('bakllava');

      if (base64Image) {
        if (!isVisionCap) {
          const visionModel = models.find(m => m.includes('llava') || m.includes('vision') || m.includes('bakllava'));
          if (visionModel) {
            localStorage.setItem('preferredTextModel', activeModelToSend);
            activeModelToSend = visionModel;
            setSelectedModel(visionModel);
          }
        }
      } else {
        if (isVisionCap) {
          const preferredText = localStorage.getItem('preferredTextModel');
          const fallbackText = models.find(m => !m.includes('llava') && !m.includes('vision') && !m.includes('bakllava'));
          const restoredModel = preferredText && models.includes(preferredText) ? preferredText : fallbackText;
          if (restoredModel) {
            activeModelToSend = restoredModel;
            setSelectedModel(restoredModel);
          }
        }
      }
    }
    
    // 1. Add user message to history
    let enrichedContent = text;
    if (pdfTextToSend) {
      enrichedContent = `[PDF Document Context: "${pdfToSend.name}" (${(pdfToSend.size / 1024).toFixed(1)} KB)]\n` + 
                        `Here is the extracted text from the PDF:\n${pdfTextToSend}\n\n` + 
                        `User Question: ${text}`;
    }

    const userMessage = {
      role: 'user',
      content: enrichedContent,
      displayText: text,
      image: imageToSend,
      imageBase64: base64Image,
      pdfName: pdfToSend ? pdfToSend.name : null,
      pdfSize: pdfToSend ? pdfToSend.size : null,
      timestamp: Date.now()
    };
    
    let updatedMessages = [...(activeConv?.messages || []), userMessage];
    
    // Auto-update thread name on first text message
    let updatedTitle = activeConv?.title || 'New Chat Thread';
    if ((activeConv?.messages?.length ?? 0) === 0 && text !== '') {
      updatedTitle = text.length > 28 ? text.substring(0, 25) + '...' : text;
    }
    
    let updatedConvs = conversations.map(c => 
      c.id === activeConvId ? { ...c, messages: updatedMessages, title: updatedTitle, model: activeModelToSend } : c
    );
    saveConversations(updatedConvs);
    
    // 2. Set generating & streaming states
    setIsGenerating(true);
    setStreamingResponse(' ');

    // 2.5 Real-Time Background RAG Fetchers (Parallel Execution for ultra-fast startup)
    let currencyContext = "";
    let webSearchContext = "";

    const currencyKeywords = ['rate', 'exchange', 'currency', 'convert', 'usd to', 'inr to', 'usd in', 'inr in', 'dollar', 'rupee', 'euro', 'gbp', 'inr', 'usd', 'eur', 'price of rupee'];
    const queryLower = text.toLowerCase();
    const isCurrencyQuery = currencyKeywords.some(kw => queryLower.includes(kw));

    const currencyPromise = (async () => {
      if (isCurrencyQuery) {
        try {
          const res = await fetch("https://open.er-api.com/v6/latest/USD");
          if (res.ok) {
            const data = await res.json();
            const inr = data.rates.INR;
            const eur = data.rates.EUR;
            const gbp = data.rates.GBP;
            const cad = data.rates.CAD;
            const aud = data.rates.AUD;
            const dateStr = data.time_last_update_utc || new Date().toUTCString();
            
            currencyContext = `\n\n[SYSTEM NOTIFICATION: Real-Time Currency Exchange Data loaded successfully on ${dateStr}. Use these exact exchange rates to answer the user's question. Calculate any conversions mathematically based on these numbers:
            - 1 USD = ${inr} INR (Indian Rupee)
            - 1 USD = ${eur} EUR (Euro)
            - 1 USD = ${gbp} GBP (British Pound)
            - 1 USD = ${cad} CAD (Canadian Dollar)
            - 1 USD = ${aud} AUD (Australian Dollar)
            
            For other conversions (e.g. EUR to INR), calculate them using USD as the base. Example: EUR to INR is ${inr} / ${eur} = ${(inr/eur).toFixed(4)} INR. Keep calculations precise and let the user know this is real-time exchange data.]`;
          }
        } catch (err) {
          console.error("Background currency fetch failed:", err);
        }
      }
    })();

    const webSearchPromise = (async () => {
      if (webSearchEnabled && text !== '') {
        try {
          const searchRes = await fetch(`/api/search?q=${encodeURIComponent(text)}`, {
            headers: { 'ngrok-skip-browser-warning': 'true' }
          });
          if (searchRes.ok) {
            const searchData = await searchRes.json();
            if (searchData.results && searchData.results.length > 0) {
              const snippetsStr = searchData.results.map((r, i) => `[${i+1}] "${r}"`).join("\n");
              webSearchContext = `\n\n[SYSTEM NOTIFICATION: Real-Time Web Search Results retrieved successfully for query "${text}":\n${snippetsStr}\n\nUse these live web snippets to synthesize a highly detailed, comprehensive, direct narrative answer. DO NOT just output references, URLs, list of links, or bullet points of websites. You must explain the actual facts, stories, and details of the news directly to the user in a smooth, readable paragraph structure using the snippets provided.]`;
            }
          }
        } catch (err) {
          console.error("Background Web Search fetch failed:", err);
        }
      }
    })();

    // Await all parallel background tasks to minimize latency
    await Promise.all([currencyPromise, webSearchPromise]);
    
    // 3. Prepare payload for Ollama
    const realTimeRules = "\n\n[CRITICAL DIRECTIVE: You have real-time capabilities enabled! If any real-time web search results are present in the system notifications above, you MUST synthesize their contents to write a highly detailed, comprehensive, direct answer about the facts/news itself. DO NOT just tell the user where to look, DO NOT list generic URLs or search links, and DO NOT apologize or give a list of references. Your goal is to explain the actual news/facts directly so the user gets the information immediately in a highly detailed, premium narrative format.]";
    
    const historyPayload = [{
      role: 'system',
      content: systemPrompt + currencyContext + webSearchContext + realTimeRules
    }];
    
    updatedMessages.forEach(msg => {
      const item = {
        role: msg.role,
        content: msg.content
      };
      // Attach image base64 directly from the message object (no conditional matching needed)
      if (msg.role === 'user' && msg.imageBase64) {
        item.images = [msg.imageBase64];
      }
      historyPayload.push(item);
    });
    
    const controller = new AbortController();
    abortControllerRef.current = controller;
    let fullText = '';

    try {
      // DEBUG: Log what we're sending (check browser console)
      console.log('[ChatBuddy DEBUG] Model:', activeModelToSend);
      console.log('[ChatBuddy DEBUG] Has image:', !!base64Image, base64Image ? `(${base64Image.length} chars)` : '');
      console.log('[ChatBuddy DEBUG] Has PDF text:', !!pdfTextToSend, pdfTextToSend ? `(${pdfTextToSend.length} chars)` : '');
      console.log('[ChatBuddy DEBUG] User content length:', enrichedContent.length);
      console.log('[ChatBuddy DEBUG] Payload messages count:', historyPayload.length);
      const lastMsg = historyPayload[historyPayload.length - 1];
      console.log('[ChatBuddy DEBUG] Last msg has images?', !!lastMsg?.images, lastMsg?.images ? `(${lastMsg.images[0]?.length} chars)` : '');
      console.log('[ChatBuddy DEBUG] Last msg content preview:', lastMsg?.content?.substring(0, 200));
      
      const response = await fetch(`${API_BASE}/api/chat`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': 'true'
        },
        signal: controller.signal,
        body: JSON.stringify({
          model: activeModelToSend,
          messages: historyPayload,
          options: { temperature: temp },
          keep_alive: '60m', // Keep model loaded in memory to eliminate future loading lags!
          stream: true
        })
      });
      
      if (!response.ok) {
        throw new Error('Local engine failure');
      }
      
      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let buffer = '';
      
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop();
        
        for (let line of lines) {
          if (line.trim() === '') continue;
          try {
            const json = JSON.parse(line);
            if (json.message && json.message.content) {
              fullText += json.message.content;
              setStreamingResponse(fullText);
            }
          } catch (e) {
            console.error('Error decoding line:', e);
          }
        }
      }
      
      // Complete Stream!
      const aiMessage = {
        role: 'assistant',
        content: fullText,
        timestamp: Date.now()
      };
      
      const finalConvs = conversations.map(c => 
        c.id === activeConvId ? { ...c, messages: [...updatedMessages, aiMessage], title: updatedTitle } : c
      );
      saveConversations(finalConvs);
      
      // Celebrate perfect code responses!
      if (fullText.includes('```')) {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#8b5cf6', '#ec4899', '#3b82f6']
        });
      }
      
    } catch (err) {
      if (err.name === 'AbortError') {
        console.log('[ChatBuddy] Generation aborted by the user.');
        // Save whatever text was already generated up to this point!
        if (fullText) {
          const aiMessage = {
            role: 'assistant',
            content: fullText + " _[Generation Stopped]_",
            timestamp: Date.now()
          };
          const finalConvs = conversations.map(c => 
            c.id === activeConvId ? { ...c, messages: [...updatedMessages, aiMessage], title: updatedTitle } : c
          );
          saveConversations(finalConvs);
        }
      } else {
        console.error(err);
        const errorMessage = {
          role: 'assistant',
          content: '⚠️ Failed to connect to your local Ollama instance. Is Ollama currently running?',
          timestamp: Date.now()
        };
        const errorConvs = conversations.map(c => 
          c.id === activeConvId ? { ...c, messages: [...updatedMessages, errorMessage], title: updatedTitle } : c
        );
        saveConversations(errorConvs);
      }
    } finally {
      abortControllerRef.current = null;
      setIsGenerating(false);
      setStreamingResponse('');
      setSelectedModel('auto');
      setTimeout(() => {
        if (textareaRef.current) textareaRef.current.focus();
      }, 50);
    }
  };

  const handleInputKeydown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // --- 9. HELPERS ---
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleTextareaInput = (e) => {
    const el = e.target;
    el.style.height = 'auto';
    el.style.height = el.scrollHeight + 'px';
  };

  const injectQuickPrompt = (prompt) => {
    setInputText(prompt);
    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
        textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
        textareaRef.current.focus();
      }
    }, 50);
  };

  const visionCapable = selectedModel === 'auto' || 
                         selectedModel.includes('llava') || 
                         selectedModel.includes('vision') || 
                         selectedModel.includes('bakllava');

  return (
    <div 
      className="app-container"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
    >
      {lightboxImage && (
        <div className="lightbox-overlay animate-fadeIn" onClick={() => setLightboxImage(null)}>
          <button className="lightbox-close" onClick={() => setLightboxImage(null)} title="Close Fullscreen">
            <X size={28} />
          </button>
          
          <a 
            href={lightboxImage} 
            download="ChatBuddy_Image.png" 
            target="_blank" 
            rel="noreferrer"
            className="lightbox-download-btn"
            onClick={(e) => e.stopPropagation()}
            title="Download Image"
          >
            <Download size={18} style={{ marginRight: '6px' }} />
            Download High-Res
          </a>

          <img 
            src={lightboxImage} 
            alt="Fullscreen View" 
            className="lightbox-image animate-scaleUp" 
            onClick={(e) => e.stopPropagation()} 
          />
        </div>
      )}

      {/* Animated Space Canvas & Glowing Orbs Background (always visible for ultimate aesthetics) */}
      <div className="space-bg">
        <div className="glowing-orb orb-1"></div>
        <div className="glowing-orb orb-2"></div>
        <div className="glowing-orb orb-3"></div>
      </div>

      {!isAuthenticated ? (
        <div className="signin-overlay">
          <div className="signin-card animate-fadeIn">
            <div className="signin-logo">
              <ChatBuddyLogo size={36} style={{ marginRight: '8px' }} />
              <span>ChatBuddy</span>
            </div>
            
            <h1 className="signin-title">Welcome Back</h1>
            <p className="signin-subtitle">Verify your email address to unlock your secure AI workspace</p>
            
            {authError && <div className="auth-alert error"><i className="fa-solid fa-circle-exclamation"></i>{authError}</div>}
            {authSuccess && <div className="auth-alert success"><i className="fa-solid fa-circle-check"></i>{authSuccess}</div>}

            <form onSubmit={otpSent ? handleVerifyOTP : handleSendOTP} className="signin-form">
              {!otpSent ? (
                <>
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <div className="input-with-icon">
                      <Mail size={16} className="input-icon-left" />
                      <input 
                        type="email"
                        placeholder="you@example.com"
                        className="glass-input"
                        value={authEmail}
                        onChange={(e) => setAuthEmail(e.target.value)}
                        required
                        disabled={isSendingOTP}
                        autoFocus
                      />
                    </div>
                  </div>

                  {/* Google App Password - Rendered ONLY if server does not have .env setup (Path B) */}
                  {!isServerSMTPConfigured && (
                    <div className="form-group animate-fadeIn" style={{ marginTop: '14px' }}>
                      <label className="form-label">Google App Password</label>
                      <div className="input-with-icon">
                        <Lock size={16} className="input-icon-left" />
                        <input 
                          type="password"
                          className="glass-input"
                          placeholder="16-character App Password"
                          value={smtpPass}
                          onChange={(e) => setSmtpPass(e.target.value)}
                          required
                          disabled={isSendingOTP}
                        />
                      </div>
                      <p className="smtp-help-text" style={{ marginTop: '6px' }}>
                        Enable 2-Step Verification in Google Account, search "App passwords", generate a 16-character password and paste it here.
                      </p>
                      
                      <a 
                        href="https://myaccount.google.com/apppasswords" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="google-gen-btn"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          marginTop: '10px',
                          padding: '8px 12px',
                          background: 'rgba(255, 255, 255, 0.05)',
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                          borderRadius: '8px',
                          color: '#fff',
                          textDecoration: 'none',
                          fontSize: '11.5px',
                          fontWeight: '600',
                          fontFamily: 'var(--font-header)',
                          cursor: 'pointer',
                          transition: 'background 0.2s, border-color 0.2s, box-shadow 0.2s',
                          boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                          e.currentTarget.style.borderColor = 'rgba(219, 39, 119, 0.4)';
                          e.currentTarget.style.boxShadow = '0 0 10px rgba(219, 39, 119, 0.2)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                          e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                          e.currentTarget.style.boxShadow = '0 2px 5px rgba(0,0,0,0.05)';
                        }}
                      >
                        <i className="fa-brands fa-google" style={{ marginRight: '6px', color: '#ea4335' }}></i>
                        🔑 Generate Google App Password
                      </a>
                    </div>
                  )}

                  <button 
                    type="submit" 
                    className="auth-primary-btn" 
                    disabled={isSendingOTP}
                  >
                    {isSendingOTP ? <Loader2 className="animate-spin" size={16} /> : "Send Verification OTP"}
                  </button>

                  <div className="otp-actions" style={{ marginTop: '16px', display: 'flex', justifyContent: 'center' }}>
                    <button 
                      type="button" 
                      className="otp-resend-btn" 
                      onClick={handleGuestLogin}
                      style={{ 
                        opacity: 0.85, 
                        textDecoration: 'none', 
                        fontSize: '12px', 
                        fontWeight: '600',
                        color: 'var(--text-muted)',
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        transition: 'color var(--transition-smooth)'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-main)'}
                      onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                    >
                      <Sparkles size={13} style={{ color: '#db2777' }} /> Try Guest Mode
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="form-group">
                    <label className="form-label">Enter 6-Digit OTP Code</label>
                    <div className="input-with-icon">
                      <Key size={16} className="input-icon-left" />
                      <input 
                        type="text"
                        maxLength="6"
                        pattern="\d{6}"
                        placeholder="0 0 0 0 0 0"
                        className="glass-input otp-input-field"
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                        required
                        disabled={isVerifyingOTP}
                        autoFocus
                      />
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="auth-primary-btn" 
                    disabled={isVerifyingOTP || otpCode.length !== 6}
                  >
                    {isVerifyingOTP ? <Loader2 className="animate-spin" size={16} /> : "Verify & Unlock"}
                  </button>

                  <div className="otp-actions">
                    <button 
                      type="button" 
                      className="otp-resend-btn"
                      onClick={handleSendOTP}
                      disabled={otpTimer > 0 || isSendingOTP}
                    >
                      {otpTimer > 0 ? `Resend OTP in ${otpTimer}s` : "Resend OTP"}
                    </button>
                    <button 
                      type="button" 
                      className="otp-back-btn"
                      onClick={() => {
                        setOtpSent(false);
                        setOtpCode('');
                        setAuthError('');
                        setAuthSuccess('');
                      }}
                    >
                      Change Email
                    </button>
                  </div>

                  <div className="otp-actions" style={{ marginTop: '16px', display: 'flex', justifyContent: 'center', borderTop: '1px dashed rgba(255,255,255,0.05)', paddingTop: '16px' }}>
                    <button 
                      type="button" 
                      className="otp-resend-btn" 
                      onClick={handleGuestLogin}
                      style={{ 
                        opacity: 0.85, 
                        textDecoration: 'none', 
                        fontSize: '12px', 
                        fontWeight: '600',
                        color: 'var(--text-muted)',
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        transition: 'color var(--transition-smooth)'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-main)'}
                      onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                    >
                      <Sparkles size={13} style={{ color: '#db2777' }} /> Try Guest Mode
                    </button>
                  </div>
                </>
              )}
            </form>
          </div>
        </div>
      ) : (
        <>
          {/* Sidebar Navigation */}
          <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <button className="sidebar-mobile-close" onClick={() => setIsSidebarOpen(false)}>
          <i className="fa-solid fa-xmark"></i>
        </button>
        <div className="sidebar-header">
          <ChatBuddyLogo size={32} style={{ marginRight: '10px' }} />
          <div className="logo-text">Chat<span>Buddy</span></div>
        </div>

        <button className="new-chat-btn" onClick={startNewChat}>
          <Plus size={16} /> New Chat
        </button>

        <div className="chat-history-container">
          <div className="history-title">Conversations</div>
          <div id="history-list">
            {conversations.map((conv) => (
              <div 
                key={conv.id} 
                className={`history-item ${conv.id === activeConvId ? 'active' : ''}`}
                onClick={() => loadConversation(conv.id)}
              >
                <div className="history-item-details">
                  <i className="fa-regular fa-message"></i>
                  <div className="history-item-name">{conv.title}</div>
                </div>
                <div className="history-item-actions">
                  <button 
                    className="history-action-btn" 
                    onClick={(e) => renameConversation(e, conv.id)}
                    title="Rename"
                  >
                    <Edit2 size={12} />
                  </button>
                  <button 
                    className="history-action-btn" 
                    onClick={(e) => deleteConversation(e, conv.id)}
                    title="Delete"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="sidebar-footer">
          <div className="status-indicator">
            <span className={`status-dot ${isOnline ? '' : 'offline'}`}></span>
            <span>{isOnline ? 'AI Engine Active' : 'AI Engine Disconnected'}</span>
          </div>
          <button className="signout-sidebar-btn" onClick={handleSignOut}>
            <LogOut size={13} style={{ marginRight: '6px' }} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Chat Workspace */}
      <main className="main-chat-workspace">
        <nav className="top-navbar">
          {/* Mobile Navigation Toggle Buttons */}
          <button className="mobile-menu-toggle" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            <i className="fa-solid fa-bars"></i>
          </button>
          
          <div className="navbar-brand-mobile">
            Chat<span>Buddy</span>
          </div>

          <button className="mobile-settings-toggle" onClick={() => setIsSettingsOpen(!isSettingsOpen)}>
            <i className="fa-solid fa-sliders"></i>
          </button>

          {/* Collapsible settings panel wrapper */}
          <div className={`nav-settings-wrapper ${isSettingsOpen ? 'open' : ''}`}>
            <div className="nav-settings-group">
              <div className="dropdown-container">
                <label className="dropdown-label">Active Model</label>
                <select 
                  className="glass-dropdown" 
                  value={selectedModel} 
                  onChange={handleModelChange}
                  disabled={isGenerating}
                >
                  <option value="auto">🔮 Auto Smart Router (Recommended)</option>
                  {(() => {
                    const seenFriendlyNames = new Set();
                    return models.filter(m => {
                      const friendly = getModelFriendlyName(m);
                      if (seenFriendlyNames.has(friendly)) {
                        return false;
                      }
                      seenFriendlyNames.add(friendly);
                      return true;
                    }).map(m => (
                      <option key={m} value={m}>
                        {getModelFriendlyName(m)}
                      </option>
                    ));
                  })()}
                </select>
              </div>

              <div className="dropdown-container">
                <label className="dropdown-label">System Guide</label>
                <select 
                  className="glass-dropdown" 
                  value={persona} 
                  onChange={handlePersonaChange}
                  disabled={isGenerating}
                >
                  <option value="assistant">General Assistant</option>
                  <option value="developer">Expert Developer</option>
                  <option value="creative">Creative Writer</option>
                  <option value="concise">Ultra-Concise Teacher</option>
                </select>
              </div>
            </div>

            <div className="nav-settings-group">
              <div className="dropdown-container">
                <label className="dropdown-label">Creativity (Temp)</label>
                <select 
                  className="glass-dropdown" 
                  value={temp} 
                  onChange={(e) => setTemp(parseFloat(e.target.value))}
                  disabled={isGenerating}
                  style={{ minWidth: '90px', textAlign: 'center' }}
                >
                  <option value={0.2}>0.2 (Exact)</option>
                  <option value={0.7}>0.7 (Balanced)</option>
                  <option value={1.0}>1.0 (Creative)</option>
                </select>
              </div>
            </div>
          </div>
        </nav>

        {/* Chat Messages Log */}
        <div className="messages-container">
          {(!activeConv || !activeConv.messages || activeConv.messages.length === 0) && !streamingResponse ? (
            <div className="welcome-screen">
              <div className="welcome-logo">
                <ChatBuddyLogo size={36} />
              </div>
              <h1 className="welcome-title">How can I help you today?</h1>
              <p className="welcome-subtitle">
                Harness the power of private local artificial intelligence securely.
              </p>
              
              <div className="welcome-cards-grid">
                <div className="welcome-card" onClick={() => injectQuickPrompt('Explain quantum computing like I am 10 years old.')}>
                  <div className="welcome-card-icon"><Atom size={20} /></div>
                  <div className="welcome-card-title">Explain Concepts</div>
                  <div className="welcome-card-desc">Explain quantum computing using analogies.</div>
                </div>
                <div className="welcome-card" onClick={() => injectQuickPrompt('Write a highly optimized quicksort algorithm in Python with descriptions.')}>
                  <div className="welcome-card-icon"><Code size={20} /></div>
                  <div className="welcome-card-title">Code Assistant</div>
                  <div className="welcome-card-desc">Write optimized quicksort in Python with docs.</div>
                </div>
                <div className="welcome-card" onClick={() => injectQuickPrompt('Create a photorealistic image of a futuristic neon city under a glass dome.')}>
                  <div className="welcome-card-icon"><Image size={20} className="image-glow" /></div>
                  <div className="welcome-card-title">Image Creator</div>
                  <div className="welcome-card-desc">Generate stunning photorealistic concepts.</div>
                </div>
                <div className="welcome-card" onClick={() => injectQuickPrompt('Create a cinematic video of a spaceship jumping through a warp gateway.')}>
                  <div className="welcome-card-icon"><Film size={20} className="video-glow" /></div>
                  <div className="welcome-card-title">Video Creator</div>
                  <div className="welcome-card-desc">Render looping cinematic animations.</div>
                </div>
                <div className="welcome-card" onClick={() => injectQuickPrompt('Design a futuristic branding logo for a tech startup named Aether.')}>
                  <div className="welcome-card-icon"><Palette size={20} className="logo-glow" /></div>
                  <div className="welcome-card-title">Logo Designer</div>
                  <div className="welcome-card-desc">Synthesize premium vector branding.</div>
                </div>
                <div className="welcome-card" onClick={() => injectQuickPrompt('Draft a persuasive marketing campaign email for a local coffee shop launching nitro cold brew.')}>
                  <div className="welcome-card-icon"><PenTool size={20} /></div>
                  <div className="welcome-card-title">Creative Drafts</div>
                  <div className="welcome-card-desc">Draft a cold brew marketing email.</div>
                </div>
              </div>
            </div>
          ) : (
            <>
              {activeConv?.messages?.map((msg, index) => {
                const isUser = msg.role === 'user';
                const timeString = new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                
                let renderContent = msg.displayText || msg.content;
                const isImageMock = !isUser && renderContent.includes('[MOCK_IMAGE_GENERATION]');
                const isVideoMock = !isUser && renderContent.includes('[MOCK_VIDEO_GENERATION]');
                const isLogoMock = !isUser && renderContent.includes('[MOCK_LOGO_GENERATION]');
                
                let cleanContent = renderContent;
                let promptText = "";
                
                // Strip old Auto-Router status prefix from any saved messages
                cleanContent = cleanContent.replace(/✨\s*\[Auto-Router:[^\]]*\]\s*[^\n]*\n*/g, '').trim();
                // Strip old image analysis notice too
                cleanContent = cleanContent.replace(/🔍\s*Analyzing your image[^\n]*\n*/g, '').trim();
                
                if (isImageMock || isVideoMock || isLogoMock) {
                  const tagMatch = renderContent.match(/\[MOCK_(IMAGE|VIDEO|LOGO)_GENERATION\]\s*(.*?)(?=\n\n|$)/is);
                  if (tagMatch) {
                    promptText = tagMatch[2].trim();
                  }
                  cleanContent = renderContent
                    .replace(/\[MOCK_IMAGE_GENERATION\][^\n]*/, '')
                    .replace(/\[MOCK_VIDEO_GENERATION\][^\n]*/, '')
                    .replace(/\[MOCK_LOGO_GENERATION\][^\n]*/, '')
                    .trim();
                }

                return (
                  <div key={index} className={`message-wrapper ${isUser ? 'user' : 'ai'}`}>
                    {!isUser && (
                      <div className="avatar ai">
                        <ChatBuddyLogo size={18} />
                      </div>
                    )}
                    <div className="message-bubble">
                      {msg.image && (
                        <img 
                          className="chat-attachment-img" 
                          src={msg.image} 
                          alt="Uploaded attachment" 
                          onClick={() => setLightboxImage(msg.image)}
                          style={{ cursor: 'zoom-in' }}
                        />
                      )}
                      {msg.pdfName && (
                        <div className="pdf-attachment-bubble">
                          <i className="fa-solid fa-file-pdf pdf-icon"></i>
                          <div className="pdf-info">
                            <span className="pdf-name">{msg.pdfName}</span>
                            <span className="pdf-size">{(msg.pdfSize / 1024).toFixed(1)} KB • PDF Document</span>
                          </div>
                        </div>
                      )}
                      
                      {isImageMock && <MultimodalMediaGenerator type="image" promptText={promptText} setLightboxImage={setLightboxImage} />}
                      {isVideoMock && <MultimodalMediaGenerator type="video" promptText={promptText} setLightboxImage={setLightboxImage} />}
                      {isLogoMock && <MultimodalMediaGenerator type="logo" promptText={promptText} setLightboxImage={setLightboxImage} />}

                      {cleanContent && <div dangerouslySetInnerHTML={{ __html: marked.parse(cleanContent) }} />}
                      
                      <div className="message-meta">{timeString}</div>
                    </div>
                    {isUser && (
                      <div className="avatar user">
                        <i className="fa-regular fa-user"></i>
                      </div>
                    )}
                  </div>
                );
              })}
              
              {/* Dynamic Streaming Response */}
              {isGenerating && streamingResponse && (
                <div className="message-wrapper ai">
                  <div className="avatar ai">
                    <ChatBuddyLogo size={18} />
                  </div>
                  <div className="message-bubble">
                    {streamingResponse.trim() === '' ? (
                      <div className="typing-indicator">
                        <div className="typing-dot"></div>
                        <div className="typing-dot"></div>
                        <div className="typing-dot"></div>
                      </div>
                    ) : (
                      <>
                        <div dangerouslySetInnerHTML={{ __html: marked.parse(streamingResponse) + '<span class="streaming-cursor"></span>' }} />
                      </>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar Footer */}
        <footer className="chat-input-area">
          <div className="input-outer-wrapper">
            
            {imagePreview && (
              <div className="image-preview-tray">
                <div className="preview-thumbnail">
                  <img src={imagePreview} alt="Preview thumbnail" />
                  <button className="remove-preview-btn" onClick={clearImage}>
                    <X size={10} />
                  </button>
                </div>
              </div>
            )}

            {pdfFile && (
              <div className="pdf-preview-tray">
                <div className={`pdf-preview-pill ${isParsingPDF ? 'parsing' : ''}`}>
                  <i className={`fa-solid ${isParsingPDF ? 'fa-spinner fa-spin' : 'fa-file-pdf'} pdf-icon`}></i>
                  <span className="pdf-name">
                    {isParsingPDF ? `Extracting text: ${pdfFile.name}` : pdfFile.name}
                  </span>
                  <button className="remove-preview-btn" onClick={clearPDF} disabled={isParsingPDF}>
                    <X size={10} />
                  </button>
                </div>
              </div>
            )}

            {isUploadMenuOpen && (
              <div className="upload-popover-menu">
                <button 
                  className="popover-item"
                  onClick={() => {
                    triggerCameraUpload();
                    setIsUploadMenuOpen(false);
                  }}
                >
                  <Camera size={15} className="popover-icon camera" />
                  <span>Take live photo</span>
                </button>
                <button 
                  className="popover-item"
                  onClick={() => {
                    triggerImageUpload();
                    setIsUploadMenuOpen(false);
                  }}
                >
                  <Image size={15} className="popover-icon gallery" />
                  <span>Upload from Gallery</span>
                </button>
                <button 
                  className="popover-item"
                  onClick={() => {
                    triggerPDFUpload();
                    setIsUploadMenuOpen(false);
                  }}
                >
                  <FileText size={15} className="popover-icon pdf" />
                  <span>Upload PDF Document</span>
                </button>
              </div>
            )}

            <div className="input-row">
              <input 
                type="file" 
                ref={fileInputRef} 
                id="image-upload-input" 
                accept="image/*"
                onChange={handleImageSelection}
              />
              <input 
                type="file" 
                ref={cameraInputRef} 
                id="camera-upload-input" 
                accept="image/*"
                capture="environment"
                onChange={handleImageSelection}
                style={{ display: 'none' }}
              />
              <input 
                type="file" 
                ref={pdfInputRef} 
                id="pdf-upload-input" 
                accept=".pdf"
                onChange={handlePDFSelection}
                style={{ display: 'none' }}
              />
              
              <button 
                className={`input-action-btn universal-add-btn ${isUploadMenuOpen ? 'active' : ''}`}
                onClick={() => setIsUploadMenuOpen(!isUploadMenuOpen)}
                disabled={isGenerating}
                style={{
                  color: 'var(--accent-pink)',
                  cursor: 'pointer'
                }}
                title="Add attachment"
              >
                <Plus size={18} />
              </button>

              <button 
                className={`input-action-btn ${webSearchEnabled ? 'web-search-active' : ''}`} 
                onClick={() => setWebSearchEnabled(!webSearchEnabled)}
                disabled={isGenerating}
                style={{
                  borderColor: webSearchEnabled ? 'var(--accent-blue)' : 'transparent'
                }}
                title="Search the Web for real-time live answers"
              >
                <i className={`fa-solid fa-earth-americas ${webSearchEnabled ? 'fa-spin' : ''}`} style={{ fontSize: '16px', animationDuration: '8s' }}></i>
              </button>

              <button 
                className={`input-action-btn mic-btn ${isListening ? 'listening' : ''}`}
                onClick={toggleListening}
                disabled={isGenerating}
                style={{
                  cursor: 'pointer'
                }}
                title={isListening ? "Listening... click to stop" : "Voice Dictation (Speech to Text)"}
              >
                <Mic size={18} />
              </button>

              <textarea 
                className="chat-input"
                ref={textareaRef}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleInputKeydown}
                onInput={handleTextareaInput}
                placeholder={isParsingPDF ? "Extracting document text..." : "Ask ChatBuddy"}
                disabled={isGenerating || isParsingPDF}
                rows={1}
              />

              <button 
                className={`input-action-btn ${isGenerating ? 'stop-btn' : 'send-btn'}`}
                onClick={isGenerating ? stopGeneration : sendMessage}
                disabled={isParsingPDF}
                title={isGenerating ? "Stop generating" : "Send message"}
              >
                {isGenerating ? (
                  <Square size={16} fill="currentColor" />
                ) : isParsingPDF ? (
                  <Loader2 className="animate-spin" size={16} />
                ) : (
                  <Send size={16} />
                )}
              </button>
            </div>
          </div>
        </footer>
      </main>
      </>)}
    </div>
  );
}
