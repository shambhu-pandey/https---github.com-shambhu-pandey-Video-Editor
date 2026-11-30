import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  Play,
  Scissors,
  Captions,
  Languages,
  Zap,
  ArrowRight,
  Menu,
  X,
  Check,
  Video,
  WandSparkles,
  Clock3,
  Download,
  Mic2,
  Camera,
  GraduationCap,
  BriefcaseBusiness,
  MonitorPlay,
} from "lucide-react";
import "./Landing.css";

const features = [
  {
    icon: <Captions size={23} />,
    title: "AI Captions & Subtitles",
    description:
      "Generate speech-to-text captions with word-level timing, punctuation and editable subtitles.",
    tag: "CORE TOOL",
    status: "MVP",
  },
  {
    icon: <Languages size={23} />,
    title: "Hindi & Hinglish",
    description:
      "Create captions for Hindi, English and mixed-language conversations, with more languages planned.",
    tag: "LANGUAGE",
    status: "PLANNED",
  },
  {
    icon: <Scissors size={23} />,
    title: "AI Reel Generator",
    description:
      "Discover engaging moments in longer recordings and turn them into short-form video clips.",
    tag: "AI POWERED",
    status: "PLANNED",
  },
  {
    icon: <Zap size={23} />,
    title: "Animated Subtitles",
    description:
      "Customize fonts, colors, word highlighting, animations and subtitle positions.",
    tag: "CREATIVE TOOL",
    status: "PLANNED",
  },
  {
    icon: <WandSparkles size={23} />,
    title: "Smart AI Editing",
    description:
      "Get suggestions for hook titles, zoom effects, transitions and visual improvements.",
    tag: "AI ASSISTANT",
    status: "FUTURE",
  },
  {
    icon: <Video size={23} />,
    title: "Professional Video Editor",
    description:
      "Trim, split, crop, resize and arrange video, text and audio on an editing timeline.",
    tag: "EDITOR",
    status: "PLANNED",
  },
  {
    icon: <Play size={23} />,
    title: "Long Video Clipping",
    description:
      "Repurpose podcasts, interviews, lectures and long recordings into shareable clips.",
    tag: "REPURPOSING",
    status: "PLANNED",
  },
  {
    icon: <Download size={23} />,
    title: "Flexible Video Export",
    description:
      "Prepare content in vertical, square, portrait and landscape formats for social platforms.",
    tag: "EXPORT",
    status: "PLANNED",
  },
];

const faqs = [
  {
    question: "What is KrishCut AI?",
    answer:
      "KrishCut AI is a browser-based video creation platform being developed to bring AI transcription, caption customization, video editing and short-form content creation into one workspace.",
  },
  {
    question: "Can I generate captions automatically?",
    answer:
      "Automatic transcription and word-level captions are part of the planned core functionality. The first release will focus on making this workflow reliable and easy to edit.",
  },
  {
    question: "Will KrishCut support Hindi and Hinglish?",
    answer:
      "Hindi, English and Hinglish are key language priorities for the planned captioning workflow. Additional language support may be added over time.",
  },
  {
    question: "Can I turn a long video into short Reels?",
    answer:
      "AI-based highlight detection and long-video clipping are planned features for a future release.",
  },
  {
    question: "Can I customize my subtitles?",
    answer:
      "The planned caption editor will let creators customize font, color, size, position and animation styles.",
  },
  {
    question: "Is KrishCut free?",
    answer:
      "The account and workspace foundation is being developed first. Final free-plan limits and subscription pricing will be announced when the billing system is ready.",
  },
];

function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app">
      <nav className="navbar">
        <Link to="/" className="logo" onClick={closeMenu}>
          <span className="logo-icon"><Sparkles size={21} /></span>
          KrishCut <span className="logo-ai">AI</span>
        </Link>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#features" onClick={closeMenu}>Features</a>
          <a href="#how-it-works" onClick={closeMenu}>How it works</a>
          <a href="#pricing" onClick={closeMenu}>Pricing</a>
          <a href="#faq" onClick={closeMenu}>FAQs</a>
        </div>

        <div className="nav-actions">
          <Link to="/login" className="login-btn">Log in</Link>
          <Link to="/register" className="primary-btn small-btn">
            Get Started <ArrowRight size={16} />
          </Link>
        </div>
      </nav>

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="hero-content">
            <div className="announcement">
              <Sparkles size={14} />
              Your AI-powered video creation studio
            </div>

            <h1>
              Turn Your Videos Into
              <span className="gradient-text"> Viral Content.</span>
            </h1>

            <p className="hero-description">
              Create stunning captions, engaging reels, and professional
              videos with AI. Spend less time editing and more time creating.
            </p>

            <div className="hero-buttons">
              <Link to="/register" className="primary-btn">
                Start Creating Free <ArrowRight size={18} />
              </Link>
              <button className="secondary-btn" onClick={() => setDemoOpen(true)}>
                <Play size={17} /> Watch Demo
              </button>
            </div>

            <div className="hero-note">
              <Check size={15} /> No editing experience required
              <span>·</span> Free to get started
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow" />
            <div className="video-card">
              <div className="video-top">
                <div className="video-brand">
                  <span className="live-dot" /> KRISHCUT STUDIO
                </div>
                <span className="video-duration">00:24</span>
              </div>

              <div className="video-preview">
                <div className="preview-glow" />
                <div className="preview-play">
                  <Play size={25} fill="currentColor" />
                </div>
                <div className="subtitle-preview">
                  CREATE SOMETHING
                  <span>AMAZING TODAY!</span>
                </div>
                <div className="preview-caption-label">
                  <Sparkles size={12} /> AI GENERATED CAPTIONS
                </div>
              </div>

              <div className="video-controls">
                <span>00:08</span>
                <div className="timeline"><div className="timeline-progress" /></div>
                <span>00:24</span>
              </div>

              <div className="video-tags">
                <span><Captions size={13} /> AI Captions</span>
                <span><WandSparkles size={13} /> Animated Text</span>
                <span><Scissors size={13} /> Smart Edit</span>
              </div>
            </div>

            <div className="floating-card floating-top">
              <Sparkles size={16} />
              <span>AI captions generated</span>
              <Check size={15} className="success-icon" />
            </div>
            <div className="floating-card floating-bottom">
              <Scissors size={17} />
              <span>Ready for Reels</span>
            </div>
          </div>
        </section>

        {/* TRUST STRIP */}
        <section className="trust-section">
          <p>TOOLS FOR YOUR COMPLETE VIDEO WORKFLOW</p>
          <div className="trust-items">
            <span><Captions size={16} /> AI Transcription</span>
            <span><Sparkles size={16} /> Smart Captions</span>
            <span><Video size={16} /> Video Editing</span>
            <span><Scissors size={16} /> Short-form Clips</span>
          </div>
        </section>

        {/* FEATURES */}
        <section className="features-section" id="features">
          <div className="section-heading">
            <span className="section-label">POWERFUL FEATURES</span>
            <h2>Everything to create <span className="gradient-text">better content.</span></h2>
            <p>One platform for your complete video creation workflow.</p>
          </div>

          <div className="features-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.title}>
                <div className="feature-card-top">
                  <div className="feature-icon">{feature.icon}</div>
                  <span className="feature-tag">{feature.tag}</span>
                </div>
                <span className={`feature-status status-${feature.status.toLowerCase()}`}>
                  {feature.status}
                </span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <a href="#how-it-works">Explore workflow <ArrowRight size={15} /></a>
              </article>
            ))}
          </div>
        </section>

        {/* WHY KRISHCUT */}
        <section className="why-section">
          <div className="section-heading">
            <span className="section-label">WHY KRISHCUT AI</span>
            <h2>Spend less time editing. <span className="gradient-text">Create more.</span></h2>
            <p>A smarter video creation workflow designed to help you focus on your ideas instead of repetitive editing tasks.</p>
          </div>
          <div className="why-grid">
            <article className="why-card">
              <div className="why-icon"><Zap size={24} /></div>
              <h3>Save Valuable Time</h3>
              <p>Reduce repetitive work with automated transcription, caption generation and AI-assisted editing.</p>
            </article>
            <article className="why-card">
              <div className="why-icon"><WandSparkles size={24} /></div>
              <h3>Make Content Your Own</h3>
              <p>Customize caption styles, text, colors and video layouts to match your creative identity.</p>
            </article>
            <article className="why-card">
              <div className="why-icon"><MonitorPlay size={24} /></div>
              <h3>One Creative Workspace</h3>
              <p>Bring transcription, short-form content creation and video editing together in one platform.</p>
            </article>
          </div>
        </section>

        {/* EDITING SHOWCASE */}
        <section className="editing-showcase">
          <div className="showcase-copy">
            <span className="section-label">A SMARTER WAY TO EDIT</span>
            <h2>From raw footage to <span className="gradient-text">polished content.</span></h2>
            <p>KrishCut is being built to assist you throughout your video creation journey — from understanding your speech to customizing captions and preparing your final video.</p>
            <div className="showcase-benefits">
              <div><Check size={17} /> Automatic speech transcription</div>
              <div><Check size={17} /> Word-level caption synchronization</div>
              <div><Check size={17} /> Customizable subtitle designs</div>
              <div><Check size={17} /> Short-form video creation workflow</div>
            </div>
            <Link to="/register" className="primary-btn">Start Your Project <ArrowRight size={17} /></Link>
          </div>

          <div className="editing-preview">
            <div className="editing-preview-top">
              <span><Sparkles size={16} /> KRISHCUT AI WORKSPACE</span>
              <span className="preview-pill">CONCEPT PREVIEW</span>
            </div>
            <div className="editing-screen">
              <div className="editing-screen-glow" />
              <div className="editing-screen-play"><Play size={23} fill="currentColor" /></div>
              <h3>YOUR STORY.</h3>
              <h3 className="gradient-text">YOUR STYLE.</h3>
              <span className="editing-caption">CAPTION PREVIEW</span>
            </div>
            <div className="editing-timeline">
              <span>00:00</span>
              <div className="editing-track"><i /><i /><i /></div>
              <span>00:30</span>
            </div>
            <div className="editing-layers">
              <span>VIDEO</span><span>CAPTIONS</span><span>AUDIO</span>
            </div>
          </div>
        </section>

        {/* LANGUAGE AND FORMATS */}
        <section className="language-section">
          <div className="section-heading">
            <span className="section-label">MADE FOR EVERY CREATOR</span>
            <h2>Your language. <span className="gradient-text">Your platform.</span></h2>
            <p>KrishCut's planned workflow focuses on multilingual content and formats for popular social platforms.</p>
          </div>
          <div className="language-grid">
            <article className="language-card">
              <Languages size={27} />
              <h3>Language Support</h3>
              <div className="language-chips">
                <span>English</span><span>हिन्दी</span><span>Hinglish</span><span>More planned</span>
              </div>
              <p>Create captions that match the way your audience speaks and reads.</p>
            </article>
            <article className="language-card">
              <Video size={27} />
              <h3>Video Formats</h3>
              <div className="format-list">
                <div><span>9:16</span> Reels & Shorts</div>
                <div><span>16:9</span> YouTube Videos</div>
                <div><span>1:1</span> Square Posts</div>
                <div><span>4:5</span> Portrait Posts</div>
              </div>
              <p>Plan your videos for different platforms and viewing experiences.</p>
            </article>
          </div>
        </section>

        {/* CREATOR USE CASES */}
        <section className="creator-section">
          <div className="section-heading">
            <span className="section-label">BUILT FOR CREATORS</span>
            <h2>One platform. <span className="gradient-text">Endless possibilities.</span></h2>
            <p>Whether you educate, entertain, promote or inspire, make your videos work harder.</p>
          </div>
          <div className="creator-grid">
            <article className="creator-card">
              <div className="creator-icon"><Mic2 size={25} /></div>
              <h3>Podcasters</h3>
              <p>Repurpose long conversations into short, captioned clips for your audience.</p>
              <span>Podcast to Reels</span>
            </article>
            <article className="creator-card">
              <div className="creator-icon"><GraduationCap size={25} /></div>
              <h3>Teachers & Educators</h3>
              <p>Create accessible lessons, tutorials and educational videos with subtitles.</p>
              <span>Educational Videos</span>
            </article>
            <article className="creator-card">
              <div className="creator-icon"><Camera size={25} /></div>
              <h3>Content Creators</h3>
              <p>Make engaging Reels, Shorts and social media videos with personalized captions.</p>
              <span>Social Media Content</span>
            </article>
            <article className="creator-card">
              <div className="creator-icon"><BriefcaseBusiness size={25} /></div>
              <h3>Businesses & Brands</h3>
              <p>Create product explainers, promotional content and marketing videos.</p>
              <span>Business Videos</span>
            </article>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="how-section" id="how-it-works">
          <div className="section-heading">
            <span className="section-label">SIMPLE WORKFLOW</span>
            <h2>From video to <span className="gradient-text">content in minutes.</span></h2>
            <p>Three simple steps to get your content ready.</p>
          </div>
          <div className="steps-grid">
            <article className="step-card">
              <div className="step-icon"><Video size={22} /></div>
              <span className="step-number">01</span>
              <h3>Upload your video</h3>
              <p>Choose a video from your device and start a new project.</p>
            </article>
            <article className="step-card">
              <div className="step-icon"><WandSparkles size={22} /></div>
              <span className="step-number">02</span>
              <h3>Let AI do the work</h3>
              <p>Generate captions and discover engaging video highlights.</p>
            </article>
            <article className="step-card">
              <div className="step-icon"><Download size={22} /></div>
              <span className="step-number">03</span>
              <h3>Edit and export</h3>
              <p>Customize your video and prepare it for your audience.</p>
            </article>
          </div>
        </section>

        {/* FEATURE COMPARISON / ROADMAP */}
        <section className="comparison-section">
          <div className="section-heading">
            <span className="section-label">THE KRISHCUT WORKSPACE</span>
            <h2>Everything connected. <span className="gradient-text">One workflow.</span></h2>
            <p>A look at the capabilities planned across your video creation journey.</p>
          </div>
          <div className="comparison-table-wrap">
            <table className="comparison-table">
              <thead><tr><th>CAPABILITY</th><th>ROADMAP</th><th>WORKFLOW</th></tr></thead>
              <tbody>
                <tr><td>Speech transcription</td><td><span className="roadmap-state state-mvp"><Check size={15} /> MVP focus</span></td><td>Upload → Transcribe</td></tr>
                <tr><td>Word-level captions</td><td><span className="roadmap-state"><Clock3 size={15} /> Planned</span></td><td>Transcribe → Style</td></tr>
                <tr><td>Caption customization</td><td><span className="roadmap-state"><Clock3 size={15} /> Planned</span></td><td>Style → Preview</td></tr>
                <tr><td>AI highlight detection</td><td><span className="roadmap-state"><Clock3 size={15} /> Future</span></td><td>Analyze → Select</td></tr>
                <tr><td>Video timeline editor</td><td><span className="roadmap-state"><Clock3 size={15} /> Planned</span></td><td>Edit → Preview</td></tr>
                <tr><td>Multiple export ratios</td><td><span className="roadmap-state"><Clock3 size={15} /> Planned</span></td><td>Choose → Export</td></tr>
              </tbody>
            </table>
          </div>
          <p className="comparison-note">This is a product roadmap, not a list of currently available tools.</p>
        </section>

        {/* PRICING */}
        <section className="pricing-section" id="pricing">
          <div className="section-heading">
            <span className="section-label">SIMPLE & FLEXIBLE</span>
            <h2>Plans for every <span className="gradient-text">creator.</span></h2>
            <p>Start exploring KrishCut for free. Choose a plan as your content needs grow.</p>
          </div>
          <div className="pricing-grid">
            <article className="price-card">
              <span className="price-label">STARTER</span>
              <h3>Free</h3>
              <p>Explore your creative possibilities.</p>
              <ul>
                <li><Check size={16} /> Account and project workspace</li>
                <li><Check size={16} /> Basic editing workflow</li>
                <li><Check size={16} /> Limited usage credits planned</li>
              </ul>
              <Link to="/register" className="price-button">Get Started</Link>
            </article>
            <article className="price-card price-featured">
              <span className="popular-tag">FOR REGULAR CREATORS</span>
              <span className="price-label">CREATOR</span>
              <h3>Coming Soon</h3>
              <p>For creators producing content regularly.</p>
              <ul>
                <li><Check size={16} /> More processing credits planned</li>
                <li><Check size={16} /> Advanced caption tools planned</li>
                <li><Check size={16} /> More export options planned</li>
              </ul>
              <Link to="/register" className="price-button featured-button">Join KrishCut</Link>
            </article>
            <article className="price-card">
              <span className="price-label">PRO</span>
              <h3>Coming Soon</h3>
              <p>For professional creators and teams.</p>
              <ul>
                <li><Check size={16} /> Higher usage limits planned</li>
                <li><Check size={16} /> Advanced AI workflows planned</li>
                <li><Check size={16} /> Team features planned</li>
              </ul>
              <Link to="/register" className="price-button">Join KrishCut</Link>
            </article>
          </div>
          <p className="pricing-note">Subscription features, credit limits and pricing will be announced when billing launches.</p>
        </section>

        {/* FAQ */}
        <section className="faq-section" id="faq">
          <div className="section-heading">
            <span className="section-label">NEED HELP?</span>
            <h2>Frequently asked <span className="gradient-text">questions.</span></h2>
            <p>Some quick answers about the KrishCut platform.</p>
          </div>
          <div className="faq-list">
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="cta-section">
          <div className="cta-glow" />
          <span className="section-label">YOUR CREATIVE JOURNEY STARTS HERE</span>
          <h2>Your next great video starts here.</h2>
          <p>Bring your ideas to life with KrishCut AI.</p>
          <Link to="/register" className="primary-btn">Start Creating Free <ArrowRight size={18} /></Link>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="landing-footer">
        <Link to="/" className="logo">
          <span className="logo-icon"><Sparkles size={18} /></span>
          KrishCut <span className="logo-ai">AI</span>
        </Link>
        <p>© 2026 KrishCut AI. All rights reserved.</p>
        <div className="footer-links">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <Link to="/login">Log in</Link>
          <Link to="/register">Sign up</Link>
        </div>
      </footer>

      {/* DEMO MODAL */}
      {demoOpen && (
        <div className="demo-overlay" onClick={() => setDemoOpen(false)} role="presentation">
          <div className="demo-modal" role="dialog" aria-modal="true" aria-labelledby="demo-title" onClick={(event) => event.stopPropagation()}>
            <button className="demo-close" onClick={() => setDemoOpen(false)} aria-label="Close demo">
              <X size={21} />
            </button>
            <div className="demo-modal-icon"><Clock3 size={30} /></div>
            <h2 id="demo-title">KrishCut Studio Preview</h2>
            <p>Our interactive video editor demo is coming soon. Sign up to be among the first creators to try it.</p>
            <Link to="/register" className="primary-btn" onClick={() => setDemoOpen(false)}>
              Get Started <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default Landing;
