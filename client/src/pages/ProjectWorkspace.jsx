
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Upload,
  Film,
  Captions,
  Scissors,
  Crop,
  Type,
  Volume2,
  Download,
  Clock3,
  MoreVertical,
  LoaderCircle,
  AlertCircle,
  FolderKanban,
} from "lucide-react";

import api from "../services/api";
import DashboardSidebar from "../components/DashboardSidebar";

import "./Dashboard.css";
import "./ProjectWorkspace.css";

function ProjectWorkspace() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProject = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/projects/${id}`);
        setProject(response.data.project);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load this project."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [id]);

  const tools = [
    {
      title: "AI Captions",
      description: "Generate subtitles automatically",
      icon: Captions,
      status: "Coming next",
    },
    {
      title: "AI Reel Generator",
      description: "Find engaging moments in your video",
      icon: Scissors,
      status: "Coming next",
    },
    {
      title: "Trim Video",
      description: "Cut unwanted sections",
      icon: Crop,
      status: "Coming next",
    },
    {
      title: "Add Text",
      description: "Add titles and text overlays",
      icon: Type,
      status: "Coming next",
    },
    {
      title: "Audio Controls",
      description: "Manage video and background audio",
      icon: Volume2,
      status: "Coming next",
    },
  ];

  if (loading) {
    return (
      <div className="dashboard-layout">
        <DashboardSidebar activePage="projects" />
        <main className="dashboard-main workspace-main">
          <div className="workspace-state">
            <LoaderCircle className="workspace-spinner" size={32} />
            <p>Loading project workspace...</p>
          </div>
        </main>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="dashboard-layout">
        <DashboardSidebar activePage="projects" />
        <main className="dashboard-main workspace-main">
          <div className="workspace-error">
            <AlertCircle size={30} />
            <h2>Project unavailable</h2>
            <p>{error || "This project could not be found."}</p>
            <button onClick={() => navigate("/projects")}>
              <ArrowLeft size={17} />
              Back to My Projects
            </button>
          </div>
        </main>
      </div>
    );
  }

  const video = project.originalVideo || {};
  const hasVideo = Boolean(video.url);

  return (
    <div className="dashboard-layout">
      <DashboardSidebar activePage="projects" />

      <main className="dashboard-main workspace-main">
        {/* HEADER */}
        <header className="workspace-header">
          <div className="workspace-heading">
            <button
              className="workspace-back-btn"
              onClick={() => navigate("/projects")}
            >
              <ArrowLeft size={17} />
              My Projects
            </button>

            <h1>{project.name}</h1>

            <p>
              {project.description || "Your creative workspace"}
            </p>
          </div>

          <div className="workspace-header-actions">
            <span className={`workspace-status ${project.status}`}>
              {project.status || "draft"}
            </span>

            <button
              className="workspace-more-btn"
              title="More project options"
              onClick={() => navigate("/projects")}
            >
              <MoreVertical size={19} />
            </button>
          </div>
        </header>

        {/* PROJECT INFORMATION */}
        <section className="workspace-info-grid">
          <div className="workspace-info-card">
            <span>PROJECT STATUS</span>
            <strong>{project.status || "Draft"}</strong>
          </div>

          <div className="workspace-info-card">
            <span>CREATED ON</span>
            <strong>
              {project.createdAt
                ? new Date(project.createdAt).toLocaleDateString("en-IN")
                : "Not available"}
            </strong>
          </div>

          <div className="workspace-info-card">
            <span>VIDEO DURATION</span>
            <strong>
              {video.duration
                ? `${Math.floor(video.duration / 60)}m ${Math.floor(
                    video.duration % 60
                  )}s`
                : "Not uploaded"}
            </strong>
          </div>
        </section>

        {/* VIDEO WORKSPACE */}
        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-eyebrow">YOUR MEDIA</span>
              <h2>Video workspace</h2>
              <p>Upload and manage your original video.</p>
            </div>
          </div>

          <div className="workspace-video-area">
            {hasVideo ? (
              <div className="workspace-video-preview">
                <video
                  src={video.url}
                  controls
                  preload="metadata"
                />

                <div className="workspace-video-details">
                  <Film size={18} />
                  <div>
                    <strong>{video.fileName || "Uploaded video"}</strong>
                    <span>
                      {video.fileSize
                        ? `${(video.fileSize / (1024 * 1024)).toFixed(2)} MB`
                        : "Video file"}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="workspace-upload-placeholder">
                <div className="workspace-upload-icon">
                  <Upload size={30} />
                </div>

                <h3>Your video starts here</h3>

                <p>
                  Upload your original video to begin creating with
                  KrishCut AI.
                </p>

                <button
                  className="workspace-upload-btn"
                  disabled
                  title="Video upload will be implemented in the next milestone"
                >
                  <Upload size={17} />
                  Upload Video
                </button>

                <span className="workspace-upload-note">
                  Video upload integration is coming in the next step.
                </span>
              </div>
            )}
          </div>
        </section>

        {/* EDITING TOOLS */}
        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-eyebrow">CREATE & EDIT</span>
              <h2>Editing tools</h2>
              <p>Choose a tool for your video project.</p>
            </div>
          </div>

          <div className="workspace-tools-grid">
            {tools.map((tool) => {
              const Icon = tool.icon;

              return (
                <div className="workspace-tool-card" key={tool.title}>
                  <div className="workspace-tool-icon">
                    <Icon size={22} />
                  </div>

                  <div className="workspace-tool-content">
                    <h3>{tool.title}</h3>
                    <p>{tool.description}</p>
                  </div>

                  <span className="workspace-coming-soon">
                    {tool.status}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* TIMELINE PLACEHOLDER */}
        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-eyebrow">EDITING STUDIO</span>
              <h2>Timeline</h2>
              <p>Your video, audio and captions will appear here.</p>
            </div>
          </div>

          <div className="workspace-timeline">
            <div className="timeline-track-label">
              <Film size={16} />
              Video track
            </div>

            <div className="timeline-track">
              <span className="timeline-empty">
                {hasVideo ? "Video track ready" : "No video added"}
              </span>
            </div>

            <div className="timeline-track-label">
              <Volume2 size={16} />
              Audio track
            </div>

            <div className="timeline-track">
              <span className="timeline-empty">No audio added</span>
            </div>

            <div className="timeline-track-label">
              <Captions size={16} />
              Captions track
            </div>

            <div className="timeline-track">
              <span className="timeline-empty">No captions generated</span>
            </div>
          </div>
        </section>

        <footer className="workspace-footer">
          <span>KrishCut AI · Project Workspace</span>
          <span>Made for creators. ✦</span>
        </footer>
      </main>
    </div>
  );
}

export default ProjectWorkspace;
