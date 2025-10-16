import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">NoteKeeper</Link>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/create">Create Note</Link>
      </div>
    </nav>
  );
}