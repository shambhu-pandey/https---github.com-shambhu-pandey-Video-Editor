
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  LayoutDashboard,
  FolderKanban,
  Captions,
  Scissors,
  Settings,
  CircleHelp,
  LogOut,
  Sparkles,
  Video,
  Search,
  GalleryVertical,
  GraduationCap,
  Plug,
  CreditCard,
  MoreHorizontal,
} from "lucide-react";

import "../pages/Dashboard.css";

function DashboardSidebar({ activePage = "dashboard" }) {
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

  const navItems = [
    {
      group: "CREATE",
      items: [
        { label: "Dashboard", icon: LayoutDashboard, route: "/dashboard", key: "dashboard" },
        { label: "My Projects", icon: FolderKanban, route: "/projects", key: "projects" },
        { label: "AI Captions", icon: Captions, route: "/captions", key: "captions", badge: "AI" },
        { label: "AI Reel Generator", icon: Scissors, route: "/reels", key: "reels" },
        { label: "Search & Discover", icon: Search, route: "/search", key: "search" },
        { label: "Video Editor", icon: Video, route: "/editor", key: "editor" },
      ],
    },
    {
      group: "LIBRARY & LEARN",
      items: [
        { label: "Templates", icon: GalleryVertical, route: "/templates", key: "templates" },
        { label: "Tutorials", icon: GraduationCap, route: "/tutorials", key: "tutorials" },
        { label: "Editor Plugins", icon: Plug, route: "/plugins", key: "plugins" },
      ],
    },
    {
      group: "ACCOUNT",
      items: [
        { label: "Settings", icon: Settings, route: "/settings", key: "settings" },
        { label: "Manage Subscription", icon: CreditCard, route: "/subscription", key: "subscription" },
        { label: "Help & Support", icon: CircleHelp, route: "/help", key: "help" },
      ],
    },
  ];

  return (
    <aside className="sidebar">
      <div
        className="sidebar-logo"
        onClick={() => navigate("/dashboard")}
      >
        <span className="brand-symbol">
          <Sparkles size={21} />
        </span>
        <span>KrishCut <b>AI</b></span>
      </div>

      <button className="workspace-switcher">
        <span className="workspace-avatar">
          {user?.name?.charAt(0)?.toUpperCase() || "S"}
        </span>
        <span>My Workspace</span>
        <MoreHorizontal size={17} />
      </button>

      {navItems.map((group) => (
        <div className="sidebar-group" key={group.group}>
          <p className="workspace-label">{group.group}</p>

          <nav className="sidebar-nav">
            {group.items.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.key}
                  className={`sidebar-link ${
                    activePage === item.key ? "active" : ""
                  }`}
                  onClick={() => navigate(item.route)}
                >
                  <Icon size={17} />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="sidebar-new">{item.badge}</span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      ))}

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
  );
}

export default DashboardSidebar;
