import React, { useState } from "react";
import "./FileList.css";

export default function FileList({ files, dispatch }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(null);

  const successFiles = files.filter((f) => f.status === "success");

  const currentImage = successFiles[currentIndex]?.preview;

  // ✅ SAFE DATE FORMATTER
  const formatDate = (date) => {
    if (!date) return "-";

    const d = new Date(date);
    if (isNaN(d.getTime())) return "-";

    return `${d.toLocaleDateString()} ${d.toLocaleTimeString()}`;
  };

  const openPreview = (file) => {
    const index = successFiles.findIndex((f) => f.id === file.id);
    setCurrentIndex(index);
    setSelectedImage(file.preview);
  };

  const closePreview = () => {
    setCurrentIndex(null);
    setSelectedImage(null);
  };

  const nextImage = (e) => {
    e.stopPropagation();
    if (currentIndex < successFiles.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const prevImage = (e) => {
    e.stopPropagation();
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  return (
    <>
      {/* EMPTY STATE */}
      {successFiles.length === 0 ? (
        <div className="empty-state">Not uploaded yet</div>
      ) : (
        <div className="gallery">
          {successFiles.map((file) => (
            <div key={file.id} className="gallery-card">
              
              {/* IMAGE */}
              <img src={file.preview} alt={file.name} />

              {/* FILE INFO */}
              <div className="file-info">
                <p className="name">{file.name}</p>

                <p className="meta">
                  {(file.size / 1024).toFixed(1)} KB
                </p>

                <p className="meta">
                  {formatDate(file.createdAt)}
                </p>
              </div>

              {/* BUTTONS */}
              <div className="card-buttons">
                <button
                  className="preview-btn"
                  onClick={() => openPreview(file)}
                >
                  Preview
                </button>

                <button
                  className="delete-btn"
                  onClick={() =>
                    dispatch({
                      type: "REMOVE_FILE",
                      payload: file.id,
                    })
                  }
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* PREVIEW MODAL */}
      {currentIndex !== null && (
        <div className="preview-modal">
          <div className="preview-box">

            {/* HEADER */}
            <div className="modal-header">
              

              <button
                className="delete-btn-modal"
                onClick={() =>
                  dispatch({
                    type: "REMOVE_FILE",
                    payload: successFiles[currentIndex].id,
                  })
                }
              >
                Delete
              </button>

              <button className="close-btn" onClick={closePreview}>
                ✕
              </button>
            </div>

            {/* IMAGE */}
            <div className="image-area">
              <img src={currentImage} alt="preview" />
            </div>
          </div>

          {/* NAV */}
          <button
            className={`nav left ${currentIndex === 0 ? "disabled" : ""}`}
            onClick={prevImage}
          >
            ←
          </button>

          <button
            className={`nav right ${
              currentIndex === successFiles.length - 1 ? "disabled" : ""
            }`}
            onClick={nextImage}
          >
            →
          </button>
        </div>
      )}
    </>
  );
}