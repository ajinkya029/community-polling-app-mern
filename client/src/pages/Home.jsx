import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Sparkles, Users, Vote } from "lucide-react";
import api from "../api";
import PollCard from "../components/PollCard";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const [polls, setPolls] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { user } = useAuth();

  useEffect(() => {
    setLoading(true);
    api.get("/polls", { params: { search, status } })
      .then(({ data }) => { setPolls(data.polls); setError(""); })
      .catch(() => setError("Could not load polls. Check that the API server is running."))
      .finally(() => setLoading(false));
  }, [search, status]);

  return <><section className="hero"><div className="hero-glow"/><div className="hero-content">
    <div className="eyebrow"><Sparkles size={14}/> YOUR COMMUNITY, YOUR VOICE</div>
    <h1>Good ideas start<br/>with <em>a question.</em></h1>
    <p>Create a poll, hear every perspective, and make better decisions together.</p>
    <div className="hero-actions"><Link to={user ? "/create" : "/register"} className="button">{user ? "Create your first poll" : "Get started"} <span>↗</span></Link><a href="#polls" className="text-link">Explore the community ↓</a></div>
    <div className="hero-stats"><span><Users size={16}/> A space for everyone</span><span><Vote size={16}/> Every vote counts</span></div>
  </div><div className="hero-art" aria-hidden="true"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-card"><div className="art-card-head"><span className="mini-dot"/> COMMUNITY CHECK-IN</div><strong>What should we<br/>do together?</strong><div className="art-option selected"><span className="radio"/>Host a meetup <b>48%</b></div><div className="art-option"><span className="radio"/>Start a book club <b>32%</b></div><div className="art-option"><span className="radio"/>Plan a game night <b>20%</b></div><div className="art-footer">✦  25 people have voted</div></div><div className="floating-note">Your voice matters <span>✳</span></div></div></section>
  <main id="polls" className="main-content"><div className="section-heading"><div><div className="eyebrow dark">THE COMMUNITY BOARD</div><h2>Find your next <em>conversation.</em></h2></div><span className="poll-count">{polls.length} polls</span></div>
    <div className="toolbar"><label className="search-box"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search questions..."/></label><div className="filters">{["all","active","closed"].map(s=><button key={s} onClick={()=>setStatus(s)} className={status===s?"filter active-filter":"filter"}>{s==="all"?"All polls":s==="active"?"Open":"Closed"}</button>)}</div></div>
    {error && <div className="notice error">{error}</div>}
    {loading ? <div className="empty-state">Loading community polls…</div> : polls.length ? <div className="poll-grid">{polls.map(p=><PollCard key={p.id} poll={p}/>)}</div> : <div className="empty-state"><div className="empty-icon">✳</div><h3>No polls found</h3><p>Try another search or be the first to start a conversation.</p>{user && <Link className="button" to="/create">Create a poll</Link>}</div>}
  </main><footer className="footer"><span className="brand">gather<span className="brand-dot">.</span></span><span>Better conversations. Better communities.</span><span>Made for curious minds ✳</span></footer></>;
}
