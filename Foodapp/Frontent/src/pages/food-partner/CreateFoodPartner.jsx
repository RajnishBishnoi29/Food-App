import React, { useState, useRef, useEffect } from "react";
import "../../styles/CreateFoodPartner.css";
import axios from "axios";
import { toast } from "react-toastify";

const CreateFoodPartner = () => {
  const [videoFile, setVideoFile] = useState(null);
  const [videoPreview, setVideoPreview] = useState(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const videoRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!videoFile) {
      setVideoPreview(null);
      return;
    }
    const url = URL.createObjectURL(videoFile);
    setVideoPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [videoFile]);

  const processFile = (file) => {
    if (!file) return;
    if (!file.type.startsWith("video/")) {
      setError("Please select a valid video file.");
      toast.error("❌ Please select a valid video file.");
      return;
    }
    if (file.size > 100 * 1024 * 1024) {
      setError("Video must be smaller than 100MB.");
      toast.error("❌ Video must be smaller than 100MB.");
      return;
    }
    setError("");
    setVideoFile(file);
  };

  const handleInputChange = (e) => {
    const file = e.target.files && e.target.files[0];
    processFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const file =
      e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    processFile(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const openFilePicker = () => {
    if (inputRef.current) inputRef.current.click();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Name is required.");
      toast.error("❌ Name is required.");
      return;
    }
    if (!description.trim()) {
      setError("Description is required.");
      toast.error("❌ Description is required.");
      return;
    }
    if (!videoFile) {
      setError("Please upload a video.");
      toast.error("❌ Please upload a video.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const formData = new FormData();
      formData.append("video", videoFile);
      formData.append("name", name);
      formData.append("description", description);

      const res = await axios.post(
        `http://localhost:3000/api/food`,
        formData,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      toast.success("✅ " + res.data.message);
      console.log("Created food:", res.data);

      // reset
      setName("");
      setDescription("");
      setVideoFile(null);
    } catch (err) {
      console.error("Error creating food:", err);
      const msg =
        err.response?.data?.message || "Failed to create food. Try again.";
      setError(msg);
      toast.error("❌ " + msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-food-page">
      <form className="food-form" onSubmit={handleSubmit}>
        <h1 className="form-title">Create Food</h1>
         <a href="/">Go back</a>

        <label className="field-label" htmlFor="video">
          Video
        </label>

        <div
          className="video-dropzone"
          onClick={openFilePicker}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          
          <input
            ref={inputRef}
            id="video"
            className="input-file-hidden"
            type="file"
            accept="video/*"
            onChange={handleInputChange}
          />
          
          <div className="dz-inner" role="button" tabIndex={0}>
            <div className="dz-icon">📁</div>
            <div className="dz-instruction">
              <strong>Tap to upload</strong> or drag and drop
            </div>
            <div className="dz-subtext">MP4, WebM, MOV · Up to ~100MB</div>
            {videoFile && <div className="dz-file-name">{videoFile.name}</div>}
          </div>
          
        </div>
       

        {videoPreview && (
          <div className="video-preview">
            <video
              ref={videoRef}
              src={videoPreview}
              controls
              playsInline
              className="preview-player"
            />
            <button
              type="button"
              className="remove-btn"
              onClick={() => setVideoFile(null)}
            >
              Remove
            </button>
            
          </div>
        )}

        <label className="field-label" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          className="text-input"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter food name"
        />

        <label className="field-label" htmlFor="description">
          Description
        </label>
        <textarea
          id="description"
          className="text-area"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Short description"
          rows="4"
        />

        {error && <div className="form-error">{error}</div>}

        <div className="actions">
          <button type="submit" className="primary-btn" disabled={loading}>
            {loading ? "Creating..." : "Create"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateFoodPartner;
