
import React, { useReducer, useEffect, useRef, useState } from "react";
import "./App.css";

import Header from "./Header";
import Home from "./Home";
import FileList from "./FileList";
import { reducer, initialState } from "./reducer";

export default function App() {
  const [page, setPage] = useState("home");

  const [state, dispatch] = useReducer(
    reducer,
    initialState,
    (init) => {
      const saved = localStorage.getItem("upload_manager");
      return saved ? JSON.parse(saved) : init;
    }
  );

  const uploadIntervals = useRef({});

  useEffect(() => {
    localStorage.setItem("upload_manager", JSON.stringify(state));
  }, [state]);

  const handleFiles = (files) => {
  const list = Array.from(files).map((file) => ({
  id: Date.now() + Math.random(),
  name: file.name,
  size: file.size,
  file,
  preview: file.type.startsWith("image/")
    ? URL.createObjectURL(file)
    : null,
  progress: 0,
  status: "idle",
  error: null,

  // ✅ THIS WAS MISSING
  createdAt: new Date().toISOString(),
}));

    dispatch({ type: "ADD_FILES", payload: list });

    setTimeout(() => {
      list.forEach((f) => startUpload(f.id));
    }, 200);
  };

const startUpload = (id) => {
  dispatch({ type: "START_UPLOAD", payload: id });

  let progress = 0; // reset every time

  uploadIntervals.current[id] = setInterval(() => {
    progress += Math.random() * 15 + 5;

    // ❌ FAILED
    if (Math.random() < 0.07) {
      clearInterval(uploadIntervals.current[id]);

      dispatch({
        type: "UPLOAD_FAILED",
        payload: { id, error: "Upload Failed" },
      });

      return; // ❗ IMPORTANT: no hide here now
    }

    // ✅ SUCCESS
    if (progress >= 100) {
      clearInterval(uploadIntervals.current[id]);

      dispatch({ type: "UPLOAD_SUCCESS", payload: id });

      setTimeout(() => {
        dispatch({ type: "HIDE_FILE", payload: id });
      }, 2500);

      return;
    }

    dispatch({
      type: "UPDATE_PROGRESS",
      payload: { id, progress },
    });
  }, 400);
};

  const cancelUpload = (id) => {
  clearInterval(uploadIntervals.current[id]);

  dispatch({ type: "CANCEL_UPLOAD", payload: id });

  setTimeout(() => {
    dispatch({ type: "HIDE_FILE", payload: id });
  }, 3000);
};

  const retryUpload = (id) => {
    dispatch({ type: "RETRY_UPLOAD", payload: id });
    setTimeout(() => startUpload(id), 300);
  };

const activeFiles = state.files.filter(
  (f) => !f.hidden
);
  


  return (
    <div className="container">
      <Header page={page} setPage={setPage} />

      {page === "home" && <Home handleFiles={handleFiles} />}

      {page === "list" && (
        <FileList files={state.files} dispatch={dispatch} />
      )}

      {/* Toast stays here (global UI) */}
      <div className="toast-container">
        {activeFiles.map((file) => (
          <div key={file.id} className="toast">
            <div className="toast-top">
              <span>{file.name}</span>
              <span>{file.status}</span>
              <span>{Math.round(file.progress || 0)}%</span>
            </div>

            <div className="toast-bar">
              <div
                className="toast-progress"
                style={{ width: `${file.progress || 0}%` }}
              />
            </div>

            <div className="toast-actions">
              {file.status !== "success" &&
                file.status !== "cancelled" && (
                  <button onClick={() => cancelUpload(file.id)}>
                    Cancel
                  </button>
                )}

              {file.status === "failed" && (
                <button onClick={() => retryUpload(file.id)}>
                  Retry
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}