
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FolderKanban,
  Plus,
  Search,
  MoreVertical,
  Pencil,
  Trash2,
  X,
  LoaderCircle,
  Film,
  Clock3,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import api from "../services/api";
import DashboardSidebar from "../components/DashboardSidebar";

import "./Dashboard.css";
import "./Projects.css";

const filters = [
  "All",
  "Draft",
  "Uploading",
  "Processing",
  "Completed",
  "Failed",
];

function Projects() {
  const navigate = useNavigate();

  // STATES
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");

  const [saving, setSaving] = useState(false);
  const [menuProjectId, setMenuProjectId] = useState(null);

  // FETCH PROJECTS
  const fetchProjects = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/projects");

      setProjects(response.data.projects || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load projects."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // SEARCH AND FILTER
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch = project.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        activeFilter === "All" ||
        project.status?.toLowerCase() ===
          activeFilter.toLowerCase();

      return matchesSearch && matchesFilter;
    });
  }, [projects, search, activeFilter]);

  // CREATE PROJECT MODAL
  const openCreateModal = () => {
    setEditingProject(null);
    setProjectName("");
    setDescription("");
    setError("");
    setShowModal(true);
  };

  // EDIT PROJECT MODAL
  const openEditModal = (project) => {
    setEditingProject(project);
    setProjectName(project.name);
    setDescription(project.description || "");
    setMenuProjectId(null);
    setError("");
    setShowModal(true);
  };

  // CLOSE MODAL
  const closeModal = () => {
    if (saving) return;

    setShowModal(false);
    setEditingProject(null);
    setProjectName("");
    setDescription("");
  };

  // CREATE / UPDATE PROJECT
  const handleSaveProject = async (event) => {
    event.preventDefault();

    if (projectName.trim().length < 2) {
      setError("Project name must contain at least 2 characters.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      if (editingProject) {
        await api.put(`/projects/${editingProject._id}`, {
          name: projectName.trim(),
          description: description.trim(),
        });
      } else {
        await api.post("/projects", {
          name: projectName.trim(),
          description: description.trim(),
        });
      }

      setShowModal(false);
      setEditingProject(null);
      setProjectName("");
      setDescription("");

      await fetchProjects();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save project."
      );
    } finally {
      setSaving(false);
    }
  };

  // DELETE PROJECT
  const handleDeleteProject = async (project) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${project.name}"?`
    );

    if (!confirmed) return;

    try {
      setMenuProjectId(null);

      await api.delete(`/projects/${project._id}`);

      setProjects((current) =>
        current.filter((item) => item._id !== project._id)
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete project."
      );
    }
  };

  // STATUS ICON
  const getStatusIcon = (status) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 size={14} />;

      case "failed":
        return <AlertCircle size={14} />;

      case "processing":
      case "uploading":
        return <LoaderCircle size={14} />;

      default:
        return <Clock3 size={14} />;
    }
  };

  // FORMAT DATE
  const formatDate = (date) => {
    if (!date) return "Recently created";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // OPEN PROJECT WORKSPACE
  const openWorkspace = (projectId) => {
    navigate(`/projects/${projectId}`);
  };

  return (
    <div className="dashboard-layout">

      {/* SIDEBAR */}
      <DashboardSidebar activePage="projects" />

      {/* MAIN CONTENT */}
      <main className="dashboard-main projects-main">

        <div className="projects-page">

          {/* PAGE HEADER */}
          <div className="projects-header">
            <div>
              <span className="projects-eyebrow">
                YOUR WORKSPACE
              </span>

              <h1>My Projects</h1>

              <p>
                Manage your video projects and continue creating.
              </p>
            </div>

            <button
              className="projects-create-btn"
              onClick={openCreateModal}
            >
              <Plus size={18} />
              New Project
            </button>
          </div>

          {/* SEARCH AND FILTERS */}
          <div className="projects-toolbar">

            <div className="projects-search">
              <Search size={18} />

              <input
                type="text"
                placeholder="Search projects..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <div className="projects-filters">
              {filters.map((filter) => (
                <button
                  key={filter}
                  className={
                    activeFilter === filter ? "active" : ""
                  }
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>

          </div>

          {/* ERROR MESSAGE */}
          {error && (
            <div className="projects-error">
              <AlertCircle size={17} />

              <span>{error}</span>

              <button
                onClick={() => setError("")}
                aria-label="Dismiss error"
              >
                <X size={16} />
              </button>
            </div>
          )}

          {/* LOADING */}
          {loading ? (
            <div className="projects-state">
              <LoaderCircle
                className="projects-spinner"
                size={30}
              />

              <p>Loading your projects...</p>
            </div>

          ) : filteredProjects.length === 0 ? (

            /* EMPTY STATE */
            <div className="projects-empty">

              <div className="projects-empty-icon">
                <FolderKanban size={34} />
              </div>

              <h2>
                {projects.length === 0
                  ? "No projects yet"
                  : "No matching projects"}
              </h2>

              <p>
                {projects.length === 0
                  ? "Create your first project and start editing videos with KrishCut AI."
                  : "Try another search or change the selected filter."}
              </p>

              {projects.length === 0 && (
                <button
                  className="projects-create-btn"
                  onClick={openCreateModal}
                >
                  <Plus size={18} />
                  Create your first project
                </button>
              )}

            </div>

          ) : (

            /* PROJECT CARDS */
            <div className="projects-grid">

              {filteredProjects.map((project) => (

                <div
                  className="project-card"
                  key={project._id}
                  onClick={() => openWorkspace(project._id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (
                      event.target === event.currentTarget &&
                      (event.key === "Enter" || event.key === " ")
                    ) {
                      event.preventDefault();
                      openWorkspace(project._id);
                    }
                  }}
                >

                  {/* PROJECT PREVIEW */}
                  <div className="project-card-preview">

                    {project.thumbnailUrl ? (
                      <img
                        src={project.thumbnailUrl}
                        alt={project.name}
                      />
                    ) : (
                      <div className="project-placeholder">
                        <Film size={34} />
                        <span>VIDEO PROJECT</span>
                      </div>
                    )}

                    {/* STATUS */}
                    <span
                      className={`project-status ${project.status || "draft"}`}
                    >
                      {getStatusIcon(project.status)}
                      {project.status || "draft"}
                    </span>

                    {/* OPTIONS MENU */}
                    <button
                      className="project-menu-btn"
                      onClick={(event) => {
                        event.stopPropagation();

                        setMenuProjectId(
                          menuProjectId === project._id
                            ? null
                            : project._id
                        );
                      }}
                      aria-label="Project options"
                    >
                      <MoreVertical size={19} />
                    </button>

                    {/* DROPDOWN */}
                    {menuProjectId === project._id && (
                      <div
                        className="project-menu"
                        onClick={(event) => event.stopPropagation()}
                      >

                        <button
                          onClick={() => openEditModal(project)}
                        >
                          <Pencil size={15} />
                          Rename / Edit
                        </button>

                        <button
                          className="delete-option"
                          onClick={() =>
                            handleDeleteProject(project)
                          }
                        >
                          <Trash2 size={15} />
                          Delete
                        </button>

                      </div>
                    )}

                  </div>

                  {/* PROJECT INFORMATION */}
                  <div className="project-card-info">

                    <h3>{project.name}</h3>

                    <p>
                      {project.description || "No description added"}
                    </p>

                    <div className="project-card-date">
                      <Clock3 size={14} />

                      Updated {formatDate(project.updatedAt)}
                    </div>

                  </div>

                </div>

              ))}

            </div>
          )}

          {/* CREATE / EDIT MODAL */}
          {showModal && (
            <div
              className="projects-modal-overlay"
              onClick={closeModal}
            >

              <div
                className="projects-modal"
                onClick={(event) => event.stopPropagation()}
              >

                {/* MODAL HEADER */}
                <div className="projects-modal-header">

                  <div>
                    <h2>
                      {editingProject
                        ? "Edit Project"
                        : "Create New Project"}
                    </h2>

                    <p>
                      {editingProject
                        ? "Update your project details."
                        : "Give your new video project a name."}
                    </p>
                  </div>

                  <button
                    onClick={closeModal}
                    aria-label="Close modal"
                    disabled={saving}
                  >
                    <X size={20} />
                  </button>

                </div>

                {/* PROJECT FORM */}
                <form onSubmit={handleSaveProject}>

                  <label htmlFor="project-name">
                    Project Name
                  </label>

                  <input
                    id="project-name"
                    type="text"
                    placeholder="e.g. My Instagram Reel"
                    value={projectName}
                    onChange={(event) =>
                      setProjectName(event.target.value)
                    }
                    maxLength={100}
                    minLength={2}
                    required
                    autoFocus
                  />

                  <label htmlFor="project-description">
                    Description
                  </label>

                  <textarea
                    id="project-description"
                    placeholder="What is this project about?"
                    value={description}
                    onChange={(event) =>
                      setDescription(event.target.value)
                    }
                    maxLength={500}
                    rows={3}
                  />

                  {/* MODAL ACTIONS */}
                  <div className="projects-modal-actions">

                    <button
                      type="button"
                      className="projects-cancel-btn"
                      onClick={closeModal}
                      disabled={saving}
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      className="projects-create-btn"
                      disabled={saving}
                    >
                      {saving ? (
                        <LoaderCircle
                          className="projects-spinner"
                          size={17}
                        />
                      ) : (
                        <Plus size={17} />
                      )}

                      {saving
                        ? "Saving..."
                        : editingProject
                        ? "Save Changes"
                        : "Create Project"}
                    </button>

                  </div>

                </form>

              </div>

            </div>
          )}

        </div>

      </main>
    </div>
  );
}

export default Projects;
