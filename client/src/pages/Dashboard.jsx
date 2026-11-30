
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FolderKanban,
  Captions,
  Scissors,
  Settings,
  CircleHelp,
  LogOut,
  Plus,
  Sparkles,
  Video,
  Coins,
  ArrowUpRight,
  Upload,
  Clock3,
  MoreHorizontal,
  Play,
  WandSparkles,
  Zap,
    Search,
  GalleryVertical,
  GraduationCap,
  Plug,
  CreditCard,
} from "lucide-react";

import "./Dashboard.css";

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const firstName = user?.name?.trim()?.split(" ")[0] || "Creator";

  const stats = [
    {
      title: "Total Projects",
      value: "0",
      description: "Your creative projects",
      icon: FolderKanban,
      color: "purple",
    },
    {
      title: "Videos Processed",
      value: "0",
      description: "Videos completed",
      icon: Video,
      color: "blue",
    },
    {
      title: "Available Credits",
      value: "30",
      description: "Credits remaining",
      icon: Coins,
      color: "green",
    },
  ];

  const tools = [
    {
      icon: Captions,
      title: "AI Captions",
      description:
        "Generate accurate subtitles with word-level timestamps and multilingual support.",
      tag: "AI POWERED",
      action: "Create captions",
      route: "/captions",
      color: "purple",
    },
    {
      icon: Scissors,
      title: "AI Reel Generator",
      description:
        "Turn long videos into short, engaging clips ready for social media.",
      tag: "SMART CLIPPING",
      action: "Generate reels",
      route: "/reels",
      color: "pink",
    },
    {
      icon: WandSparkles,
      title: "Video Editor",
      description:
        "Customize subtitles, animations, layouts and your video content.",
      tag: "CREATIVE STUDIO",
      action: "Open editor",
      route: "/editor",
      color: "blue",
    },
  ];

  return (
    <div className="dashboard-layout">

      {/* SIDEBAR */}
      
{/* SIDEBAR */}
<aside className="sidebar">

  {/* BRAND */}
  <div
    className="sidebar-logo"
    onClick={() => navigate("/dashboard")}
  >
    <span className="brand-symbol">
      <Sparkles size={21} />
    </span>
    <span>KrishCut <b>AI</b></span>
  </div>

  {/* WORKSPACE SWITCHER */}
  <button className="workspace-switcher">
    <span className="workspace-avatar">S</span>
    <span>My Workspace</span>
    <MoreHorizontal size={17} />
  </button>

  {/* CREATE */}
  <div className="sidebar-group">
    <p className="workspace-label">CREATE</p>

    <nav className="sidebar-nav">
      <button className="sidebar-link active" onClick={() => navigate("/dashboard")}>
        <LayoutDashboard size={17} />
        <span>Dashboard</span>
      </button>

      <button className="sidebar-link" onClick={() => navigate("/projects")}>
        <FolderKanban size={17} />
        <span>My Projects</span>
      </button>

      <button className="sidebar-link" onClick={() => navigate("/captions")}>
        <Captions size={17} />
        <span>AI Captions</span>
        <span className="sidebar-new">AI</span>
      </button>

      <button className="sidebar-link" onClick={() => navigate("/reels")}>
        <Scissors size={17} />
        <span>AI Reel Generator</span>
      </button>

      <button className="sidebar-link" onClick={() => navigate("/search")}>
        <Search size={17} />
        <span>Search & Discover</span>
      </button>

      <button className="sidebar-link" onClick={() => navigate("/editor")}>
        <Video size={17} />
        <span>Video Editor</span>
      </button>
    </nav>
  </div>

  {/* LIBRARY */}
  <div className="sidebar-group">
    <p className="workspace-label">LIBRARY & LEARN</p>

    <nav className="sidebar-nav">
      <button className="sidebar-link" onClick={() => navigate("/templates")}>
        <GalleryVertical size={17} />
        <span>Templates</span>
      </button>

      <button className="sidebar-link" onClick={() => navigate("/tutorials")}>
        <GraduationCap size={17} />
        <span>Tutorials</span>
      </button>

      <button className="sidebar-link" onClick={() => navigate("/plugins")}>
        <Plug size={17} />
        <span>Editor Plugins</span>
      </button>
    </nav>
  </div>

  {/* ACCOUNT */}
  <div className="sidebar-group">
    <p className="workspace-label">ACCOUNT</p>

    <nav className="sidebar-nav">
      <button className="sidebar-link" onClick={() => navigate("/settings")}>
        <Settings size={17} />
        <span>Settings</span>
      </button>

      <button className="sidebar-link" onClick={() => navigate("/subscription")}>
        <CreditCard size={17} />
        <span>Manage Subscription</span>
      </button>

      <button className="sidebar-link" onClick={() => navigate("/help")}>
        <CircleHelp size={17} />
        <span>Help & Support</span>
      </button>
    </nav>
  </div>

  {/* PLAN & USAGE */}
  <div className="sidebar-plan">
    <div className="plan-heading">
      <span>FREE PLAN</span>
      <span className="plan-badge">FREE</span>
    </div>

    <div className="usage-item">
      <div>
        <span>Caption minutes</span>
        <strong>2m / 2m</strong>
      </div>
      <div className="usage-track">
        <span style={{ width: "100%" }} />
      </div>
    </div>

    <div className="usage-item">
      <div>
        <span>Export minutes</span>
        <strong>10m / 10m</strong>
      </div>
      <div className="usage-track">
        <span style={{ width: "100%" }} />
      </div>
    </div>

    <div className="usage-item">
      <div>
        <span>AI minutes</span>
        <strong>1m / 1m</strong>
      </div>
      <div className="usage-track">
        <span style={{ width: "100%" }} />
      </div>
    </div>

    <p className="usage-reset">Allowance resets every 30 days</p>

    <button
      className="upgrade-button"
      onClick={() => navigate("/subscription")}
    >
      <Sparkles size={15} />
      Upgrade to Pro
    </button>
  </div>

  {/* USER PROFILE */}
  <div className="sidebar-user">
    <div className="user-avatar">
      {user?.name?.charAt(0)?.toUpperCase() || "U"}
    </div>

    <div className="user-info">
      <strong>{user?.name || "Creator"}</strong>
      <span>{user?.email || "Free account"}</span>
    </div>

    <button
      className="logout-btn"
      onClick={handleLogout}
      title="Logout"
    >
      <LogOut size={17} />
    </button>
  </div>

</aside>


      {/* MAIN CONTENT */}
      <main className="dashboard-main">

        {/* HEADER */}
        <header className="dashboard-header">
          <div>
            <div className="header-eyebrow">YOUR WORKSPACE</div>
            <h1>Good to see you, {firstName}! 👋</h1>
            <p>Ready to create something amazing today?</p>
          </div>

          <div className="header-actions">
            <div className="credit-badge">
              <Sparkles size={16} />
              <span>30 Free Credits</span>
            </div>

            <button
              className="header-create-btn"
              onClick={() => navigate("/projects")}
            >
              <Plus size={18} />
              New Project
            </button>
          </div>
        </header>

        {/* HERO BANNER */}
        <section className="dashboard-hero">
          <div className="hero-content">
            <div className="hero-label">
              <Sparkles size={14} />
              YOUR AI CREATIVE STUDIO
            </div>

            <h2>
              Every great video
              <br />
              starts with an <span>idea.</span>
            </h2>

            <p>
              Upload your video, generate intelligent captions,
              create engaging reels and bring your content to life.
            </p>

            <div className="hero-actions">
              <button
                className="hero-primary-btn"
                onClick={() => navigate("/projects")}
              >
                <Plus size={18} />
                Create New Project
                <ArrowUpRight size={17} />
              </button>

              <button
                className="hero-secondary-btn"
                onClick={() => navigate("/projects")}
              >
                <Upload size={17} />
                Upload Video
              </button>
            </div>

            <div className="hero-note">
              <Zap size={14} />
              AI-powered editing · Simple workflow · Creative freedom
            </div>
          </div>

          <div className="hero-decoration">
            <div className="decoration-glow" />
            <div className="studio-window">
              <div className="studio-topbar">
                <div className="studio-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span>KRISHCUT STUDIO</span>
                <Sparkles size={17} />
              </div>

              <div className="studio-preview">
                <div className="studio-play">
                  <Play size={25} fill="currentColor" />
                </div>
                <span>CREATE SOMETHING</span>
                <strong>AMAZING TODAY.</strong>
                <div className="studio-caption">
                  ✦ AI GENERATED CAPTIONS
                </div>
              </div>

              <div className="studio-timeline">
                <span>00:08</span>
                <div><span /></div>
                <span>00:24</span>
              </div>
            </div>

            <div className="floating-status">
              <span className="status-dot" />
              Your creative studio is ready
            </div>
          </div>
        </section>

        {/* STATISTICS */}
        <section className="stats-grid">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div className="stat-card" key={stat.title}>
                <div className={`stat-icon ${stat.color}`}>
                  <Icon size={21} />
                </div>

                <div className="stat-details">
                  <span>{stat.title}</span>
                  <h2>{stat.value}</h2>
                  <p>{stat.description}</p>
                </div>

                <div className="stat-arrow">
                  <ArrowUpRight size={17} />
                </div>
              </div>
            );
          })}
        </section>

        {/* AI TOOLS */}
        <section className="dashboard-section">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">CREATE MORE</span>
              <h2>Your creative tools</h2>
              <p>Everything you need to create professional videos.</p>
            </div>

            <span className="section-count">03 TOOLS</span>
          </div>

          <div className="tools-grid">
            {tools.map((tool) => {
              const Icon = tool.icon;

              return (
                <article className="tool-card" key={tool.title}>
                  <div className="tool-card-top">
                    <div className={`tool-icon ${tool.color}`}>
                      <Icon size={23} />
                    </div>
                    <span className="tool-tag">{tool.tag}</span>
                  </div>

                  <h3>{tool.title}</h3>
                  <p>{tool.description}</p>

                  <button
                    className="tool-action"
                    onClick={() => navigate(tool.route)}
                  >
                    {tool.action}
                    <ArrowUpRight size={17} />
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        {/* RECENT PROJECTS */}
        <section className="dashboard-section recent-section">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">YOUR WORK</span>
              <h2>Recent projects</h2>
              <p>Continue working on your latest creations.</p>
            </div>

            <button
              className="view-all-btn"
              onClick={() => navigate("/projects")}>
              View all projects
              <ArrowUpRight size={16} />
            </button>
          </div>

          <div className="empty-projects">
            <div className="empty-icon">
              <FolderKanban size={30} />
            </div>
             
            <h3>Your creative journey starts here</h3>

            <p>  
                     You haven't created any projects yet.
               Upload your first video and start creating.
            </p>
                
          
            <button onClick={() => navigate("/projects")}>
              <Plus size={17} />
              Create your first project
            </button>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="dashboard-footer">
          <span>© 2026 KrishCut AI. All rights reserved.</span>
          <span>Made for creators, powered by AI. ✦</span>
        </footer>

      </main>
    </div>
  );
}

export default Dashboard;
