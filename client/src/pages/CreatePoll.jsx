import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, X, ArrowLeft } from "lucide-react";
import api from "../api";

export default function CreatePoll() {
  const [question,setQuestion]=useState(""); const [description,setDescription]=useState("");
  const [options,setOptions]=useState(["",""]); const [endsAt,setEndsAt]=useState("");
  const [error,setError]=useState(""); const [busy,setBusy]=useState(false); const navigate=useNavigate();
  const updateOption=(i,value)=>setOptions(options.map((o,index)=>index===i?value:o));
  const addOption=()=>options.length<6&&setOptions([...options,""]);
  const removeOption=i=>setOptions(options.filter((_,index)=>index!==i));
  const submit=async e=>{e.preventDefault();setError("");setBusy(true);try{
    const {data}=await api.post("/polls",{question,description,options,endsAt:endsAt?new Date(endsAt).toISOString():null});navigate(`/poll/${data.poll.id}`);
  }catch(err){setError(err.response?.data?.message||"Could not create poll.");}finally{setBusy(false);}};
  return <main className="form-page"><Link to="/" className="back-link"><ArrowLeft size={16}/> Back to polls</Link><div className="eyebrow dark">START A CONVERSATION</div><h1>Ask the <em>community.</em></h1><p className="form-intro">A good question can bring people together. What would you like to know?</p>
    <form className="create-form" onSubmit={submit}><label>Poll question <span className="muted">Required</span><input value={question} onChange={e=>setQuestion(e.target.value)} maxLength="180" required placeholder="e.g. What should our next community event be?"/></label>
      <label>Context <span className="muted">Optional</span><textarea value={description} onChange={e=>setDescription(e.target.value)} maxLength="500" rows="3" placeholder="Add a little context to help people decide…"/></label>
      <div className="options-label"><strong>Answer options</strong><span className="muted">2–6 options</span></div>
      {options.map((o,i)=><div className="option-input" key={i}><span>{String(i+1).padStart(2,"0")}</span><input value={o} onChange={e=>updateOption(i,e.target.value)} maxLength="80" required placeholder={`Option ${i+1}`}/>{options.length>2&&<button type="button" className="icon-button" onClick={()=>removeOption(i)} aria-label="Remove option"><X size={17}/></button>}</div>)}
      {options.length<6&&<button type="button" className="add-option" onClick={addOption}><Plus size={16}/> Add another option</button>}
      <label className="date-label">Close voting <span className="muted">Optional</span><input type="datetime-local" value={endsAt} min={new Date(Date.now()+60000).toISOString().slice(0,16)} onChange={e=>setEndsAt(e.target.value)}/></label>
      {error&&<div className="notice error">{error}</div>}<button className="button full-button" disabled={busy}>{busy?"Publishing…":"Publish poll ↗"}</button>
    </form>
  </main>;
}
