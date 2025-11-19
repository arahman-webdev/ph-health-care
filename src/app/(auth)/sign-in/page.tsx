"use client";

import { useState, useEffect } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // Check if user is already logged in on component mount
  useEffect(() => {
    const fetchMe = async () => {
      setLoading(true);
      try {
        const res = await fetch("http://localhost:5000/api/auth/me", {
          method: "GET",
          credentials: "include", // Important: sends cookies
          headers: {
            "Content-Type": "application/json",
          },
        });

        const data = await res.json();
        console.log("User data:", data);
        
        if (res.ok && data.authenticated) {
          setUser(data.user);
        } else {
          console.log("Not authenticated:", data.message);
          setUser(null);
        }
      } catch (err) {
        console.error("Auth check error:", err);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchMe();
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/sign-in/email", {
        method: "POST",
        credentials: "include", // Important: sends cookies
        headers: { 
          "Content-Type": "application/json" 
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        setUser(data.user);
        console.log("Logged in successfully:", data);
      } else {
        console.log("Login failed:", data.message);
        alert(data.message || "Login failed");
      }
    } catch (err) {
      console.error("Login error:", err);
      alert("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    try {
      const res = await fetch("http://localhost:5000/api/auth/sign-out", {
        method: "POST",
        credentials: "include",
      });

      if (res.ok) {
        setUser(null);
        console.log("Logged out successfully");
      }
    } catch (err) {
      console.error("Logout error:", err);
    }
  }

  if (loading) {
    return <div className="p-4">Loading...</div>;
  }

  if (user) {
    return (
      <div className="p-4 space-y-4">
        <h2 className="text-xl font-bold">Welcome, {user.name}!</h2>
        <p>Email: {user.email}</p>
        <button 
          onClick={handleLogout}
          className="bg-red-500 text-white p-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleLogin} className="p-4 space-y-4 max-w-md mx-auto">
      <h1 className="text-2xl font-bold">Login</h1>
      <div>
        <input
          className="border p-2 w-full rounded"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      <div>
        <input
          className="border p-2 w-full rounded"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>
      <button 
        type="submit" 
        className="bg-black text-white p-2 rounded w-full hover:bg-gray-800 disabled:bg-gray-400"
        disabled={loading}
      >
        {loading ? "Logging in..." : "Login"}
      </button>
    </form>
  );
}