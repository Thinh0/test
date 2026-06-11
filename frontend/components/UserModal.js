"use client";

import { useState } from "react";

export default function UserModal({
  isOpen,
  onClose,
  onSave,
  user,
}) {
  // start with existing values when editing or empty fields when creating
  const [username, setUsername] = useState(user?.username ?? "");

  const [email, setEmail] = useState(user?.email ?? "");

  if (!isOpen) return null;

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h2>
          {user ? "Edit User" : "Create User"}
        </h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <br />
        <br />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br />
        <br />

        <button onClick={() => onSave({username, email})}>
          Save
        </button>

        <button onClick={onClose}style={{marginLeft: "10px",}}>
          Cancel
        </button>
      </div>
    </div>
  );
}

const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: "rgba(0,0,0,0.5)",

  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const modalStyle = {
  background: "white",
  padding: "20px",
  width: "400px",
  borderRadius: "8px",
};
