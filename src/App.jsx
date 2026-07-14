import { useState } from "react";
import "./App.css";

export default function App() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  const searchUser = async () => {
    if (!username.trim()) {
      setError("Please enter a GitHub username.");
      setUser(null);
      return;
    }

    setError("");

    try {
      const res = await fetch(
        `https://api.github.com/users/${username.trim()}`
      );

      if (!res.ok) {
        throw new Error();
      }

      const data = await res.json();
      setUser(data);
    } catch (err) {
      setError("User not found.");
      setUser(null);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      searchUser();
    }
  };

  return (
    <div className="container">
      <div className="card">

        <h1>GitHub User Finder</h1>

        <p>Search a GitHub username to see profile details.</p>

        <div className="search">
          <input
            type="text"
            name="username"
            placeholder="Enter GitHub username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={handleKeyDown}
          />

          <button onClick={searchUser}>
            Search
          </button>
        </div>

        {error && (
          <p className="error">{error}</p>
        )}

        {user && (
          <div className="profile">

            <img
              src={user.avatar_url}
              alt={user.login}
            />

            <h2>{user.name}</h2>

            <h3>@{user.login}</h3>

            {user.bio && <p>{user.bio}</p>}

            <p><strong>Location:</strong> {user.location || "N/A"}</p>

            <p><strong>Company:</strong> {user.company || "N/A"}</p>

            <p><strong>Repositories:</strong> {user.public_repos}</p>

            <p><strong>Followers:</strong> {user.followers}</p>

            <p><strong>Following:</strong> {user.following}</p>

            {user.blog && (
              <a
                href={user.blog}
                target="_blank"
                rel="noreferrer"
              >
                Website
              </a>
            )}

            <br />

            <a
              href={user.html_url}
              target="_blank"
              rel="noreferrer"
            >
              GitHub Profile
            </a>

          </div>
        )}

      </div>
    </div>
  );
}