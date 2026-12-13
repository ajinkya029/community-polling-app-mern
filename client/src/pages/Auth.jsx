import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Auth({ mode }) {
  const isRegister = mode === "register";
  const { user, login, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  if (user) return <Navigate to="/" replace/>;
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => {
    e.preventDefault(); setError(""); setBusy(true);
    try { await (isRegister ? register(form) : login({ email: form.email, password: form.password })); navigate("/"); }
    catch (err) { setError(err.response?.data?.message || "Something went wrong. Please try again."); }
    finally { setBusy(false); }
  };
  return <main className="auth-wrap"><div className="auth-panel"><div className="eyebrow dark">WELCOME TO GATHER</div><h1>{isRegister ? "Make your voice" : "Good to see"}<br/><em>{isRegister ? "part of it." : "you again."}</em></h1><p>{isRegister ? "Join the conversation. It only takes a moment." : "Log in to vote, create polls, and join the conversation."}</p>
    <form onSubmit={submit} className="auth-form">{isRegister && <label>Your name<input name="name" value={form.name} onChange={change} required maxLength="50" placeholder="Alex Morgan"/></label>}<label>Email address<input name="email" type="email" value={form.email} onChange={change} required placeholder="you@example.com"/></label><label>Password<input name="password" type="password" value={form.password} onChange={change} required minLength="8" placeholder="At least 8 characters"/></label>
      {error && <div className="notice error">{error}</div>}<button className="button full-button" disabled={busy}>{busy ? "Please wait…" : isRegister ? "Create account ↗" : "Log in ↗"}</button></form>
    <div className="auth-switch">{isRegister ? "Already part of the community?" : "New to the community?"} <Link to={isRegister?"/login":"/register"}>{isRegister?"Log in":"Create an account"}</Link></div>
  </div><aside className="auth-aside"><div className="aside-quote">“The best decisions happen when everyone gets a say.”</div><span>THE GATHER COMMUNITY</span></aside></main>;
}
