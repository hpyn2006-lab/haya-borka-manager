
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

function App() {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });

    const { data: listener } =
      supabase.auth.onAuthStateChange((_event, session) => {
        setSession(session);
      });

    return () => listener.subscription.unsubscribe();
  }, []);

  async function handleLogin(e) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) setMessage(error.message);

    setLoading(false);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
  }

  if (loading) {
    return <div style={{ padding: 30 }}>লোড হচ্ছে...</div>;
  }

  if (!session) {
    return (
      <div style={{
        minHeight: "100vh",
        background: "#171717",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 20
      }}>
        <form onSubmit={handleLogin} style={{
          background: "white",
          padding: 28,
          borderRadius: 16,
          width: "100%",
          maxWidth: 380
        }}>
          <h2 style={{ color: "#b28b43" }}>
            Haya Borka Manager
          </h2>
          <p>Admin Login</p>

          <label>Email Address</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            style={{
              width: "100%",
              padding: 12,
              margin: "8px 0 18px",
              boxSizing: "border-box"
            }}
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            style={{
              width: "100%",
              padding: 12,
              margin: "8px 0 18px",
              boxSizing: "border-box"
            }}
          />

          {message && (
            <p style={{ color: "red" }}>{message}</p>
          )}

          <button type="submit" disabled={loading} style={{
            width: "100%",
            padding: 14,
            background: "#b28b43",
            color: "white",
            border: 0,
            borderRadius: 8
          }}>
            Login
          </button>
        </form>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f5f5f5",
      color: "#222"
    }}>
      <header style={{
        background: "#171717",
        color: "#d6b56d",
        padding: 20
      }}>
        <h2>Haya Borka Manager</h2>
        <p style={{ color: "white" }}>Haya Borka House</p>
      </header>

      <main style={{ padding: 20 }}>
        <h2>ড্যাশবোর্ড</h2>
        <p>স্বাগতম! তুমি Admin হিসেবে Login করেছ।</p>
        <p>{session.user.email}</p>

        <button onClick={handleLogout} style={{
          padding: 12,
          background: "#171717",
          color: "white",
          border: 0,
          borderRadius: 8
        }}>
          Logout
        </button>
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
