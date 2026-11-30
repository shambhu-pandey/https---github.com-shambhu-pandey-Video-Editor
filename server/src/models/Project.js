
import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    // Project owner
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // Basic project information
    name: {
      type: String,
      required: [true, "Project name is required"],
      trim: true,
      minlength: 2,
      maxlength: 100,
    },

    description: {
      type: String,
      trim: true,
      maxlength: 500,
      default: "",
    },

    // Original uploaded video information
    originalVideo: {
      url: {
        type: String,
        default: "",
      },
      fileName: {
        type: String,
        default: "",
      },
      fileSize: {
        type: Number,
        default: 0,
      },
      mimeType: {
        type: String,
        default: "",
      },
      duration: {
        type: Number,
        default: 0,
      },
    },

    // Processed video information
    thumbnailUrl: {
      type: String,
      default: "",
    },

    exportedVideoUrl: {
      type: String,
      default: "",
    },

    // Project processing status
    status: {
      type: String,
      enum: [
        "draft",
        "uploading",
        "processing",
        "completed",
        "failed",
      ],
      default: "draft",
      index: true,
    },

    progress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    errorMessage: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

// Create Project model
const Project = mongoose.model("Project", projectSchema);

export default Project;
