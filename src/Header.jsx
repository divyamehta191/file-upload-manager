import React from "react";
import "./Header.css"

export default function Header({ page, setPage }) {
  return (
    <div className="header">
      <h2>Upload Manager</h2>

      <div>
        <button
          className={page === "home" ? "active" : ""}
          onClick={() => setPage("home")}
        >
          Home
        </button>

        <button
          className={page === "list" ? "active" : ""}
          onClick={() => setPage("list")}
        >
          List
        </button>
      </div>
    </div>
  );
}