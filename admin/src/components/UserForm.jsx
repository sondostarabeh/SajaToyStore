import React, { useState, useEffect } from "react";
import styles from "../styles/AdminDashboard.module.css";

const UserForm = ({ onSubmit, initialData }) => {
  const [username, setUsername] = useState(initialData?.username || "");
  const [email, setEmail] = useState(initialData?.email || "");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (initialData) {
      setUsername(initialData.username);
      setEmail(initialData.email);
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { username, email };
    if (!initialData) data.password = password; // רק ביצירת משתמש חדש
    onSubmit(data);
    if (!initialData) {
      setUsername("");
      setEmail("");
      setPassword("");
    }
  };

  return (
    <form className={styles.userForm} onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      {!initialData && (
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      )}
      <button type="submit">{initialData ? "Update" : "Add User"}</button>
    </form>
  );
};

export default UserForm;
