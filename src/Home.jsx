import React from "react";
import "./Home.css"

export default function Home({ handleFiles }) {
  return (
    <div className="upload-box">
      <h1>Upload Files</h1>

      <input
        type="file"
        multiple
        onChange={(e) => handleFiles(e.target.files)}
      />

      <p>Select files to upload</p>
    </div>
  );
}