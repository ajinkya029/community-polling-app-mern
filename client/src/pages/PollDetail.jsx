import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, BarChart3, CalendarDays, Check, Lock, Trash2 } from "lucide-react";
import api from "../api";
import { useAuth } from "../context/AuthContext";

export default function PollDetail() {
  const {id}=useParams(); const {user}=useAuth(); const navigate=useNavigate();
  const [poll,setPoll]=useState(null); const [selected,setSelected]=useState(""); const [busy,setBusy]=useState(false); const [error,setError]=useState("");
  const load=()=>api.get(`/polls/${id}`).then(({data})=>setPoll(data.poll)).catch(e=>setError(e.response?.data?.message||"Poll not found."));
  useEffect(()=>{load();},[id]);
  const closed=poll&&(poll.isClosed||(poll.endsAt&&new Date(poll.endsAt)<new Date()));
  const vote=async()=>{if(!user){navigate("/login");return;}if(!selected)return;setBusy(true);setError("");try{const {data}=await api.post(`/polls/${id}/vote`,{optionId:selected});setPoll(data.poll);}catch(e){setError(e.response?.data?.message||"Could not submit vote.");}finally{setBusy(false);}};
  const close=async()=>{try{const {data}=await api.patch(`/polls/${id}/close`);setPoll(data.poll);}catch(e){setError(e.response?.data?.message||"Could not close poll.");}};
  const remove=async()=>{if(!window.confirm("Delete this poll permanently?"))return;try{await api.delete(`/polls/${id}`);navigate("/");}catch(e){setError(e.response?.data?.message||"Could not delete poll.");}};
  if(!poll&&!error)return <div className="empty-state">Loading poll…</div>;
  if(!poll)return <main className="form-page"><div className="notice error">{error}</div><Link to="/" className="back-link">← Back to polls</Link></main>;
  const showResults=poll.voted||closed||!user;
  return <main className="detail-page"><Link to="/" className="back-link"><ArrowLeft size={16}/> All polls</Link><div className="detail-layout"><section className="detail-main">
    <div className="detail-meta"><span className={`status ${closed?"closed":"active"}`}><i/>{closed?"Voting closed":"Voting open"}</span><span><CalendarDays size={15}/> {new Date(poll.createdAt).toLocaleDateString()}</span></div>
    <h1>{poll.question}</h1>{poll.description&&<p className="detail-description">{poll.description}</p>}
    <div className="vote-panel"><div className="vote-panel-head"><div><span className="eyebrow dark">{showResults?"COMMUNITY RESULTS":"HAVE YOUR SAY"}</span><h3>{showResults?"Here's what people think":"Choose your answer"}</h3></div><span className="vote-total"><BarChart3 size={16}/>{poll.totalVotes} votes</span></div>
      <div className="results-list">{poll.options.map(o=><button type="button" key={o.id} disabled={showResults||closed} onClick={()=>setSelected(o.id)} className={`result-option ${selected===o.id?"chosen":""}`}>
        <div className="result-line"><span>{o.text}</span>{showResults&&<strong>{o.percentage}%</strong>}</div>
        {showResults?<div className="result-track"><div className="result-fill" style={{width:`${o.percentage}%`}}/></div>:<span className="select-circle">{selected===o.id&&<Check size={13}/>}</span>}
        {showResults&&<span className="result-votes">{o.votes} {o.votes===1?"vote":"votes"}</span>}
      </button>)}</div>
      {!showResults&&!closed&&<button className="button full-button" disabled={!selected||busy} onClick={vote}>{busy?"Submitting…":"Submit your vote ↗"}</button>}
      {!user&&!closed&&<p className="vote-hint"><Link to="/login">Log in</Link> to cast your vote.</p>}
      {poll.voted&&<p className="success-hint"><Check size={15}/> Your vote has been recorded. Thanks for participating!</p>}
      {error&&<div className="notice error">{error}</div>}
    </div>
  </section><aside className="detail-aside"><div className="aside-box"><span className="eyebrow dark">ABOUT THIS POLL</span><div className="about-row"><span>Created by</span><strong>{poll.createdBy?.name||"Community member"}</strong></div><div className="about-row"><span>Total votes</span><strong>{poll.totalVotes}</strong></div><div className="about-row"><span>Answer choices</span><strong>{poll.options.length}</strong></div>{poll.endsAt&&<div className="about-row"><span>Closes</span><strong>{new Date(poll.endsAt).toLocaleString()}</strong></div>}</div>
    {poll.canManage&&<div className="owner-actions"><span className="eyebrow dark">POLL MANAGEMENT</span>{!closed&&<button onClick={close} className="secondary-button"><Lock size={15}/> Close voting</button>}<button onClick={remove} className="delete-button"><Trash2 size={15}/> Delete poll</button></div>}
  </aside></div></main>;
}
