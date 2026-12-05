import { useEffect, useMemo, useState } from "react";
import { readStoredArray, writeStoredArray, getLocalDateString, daysUntil } from "../utils/campusStorage";

const KEY="campusAI_exams";
const blank={subject:"",title:"",date:"",time:"",location:"",topics:""};
function Exams(){
 const [items,setItems]=useState(()=>readStoredArray(localStorage,KEY));
 const [subjects]=useState(()=>readStoredArray(localStorage,"campusAI_subjects"));
 const [form,setForm]=useState(blank); const [editing,setEditing]=useState(null);
 useEffect(()=>writeStoredArray(localStorage,KEY,items),[items]);
 const sorted=useMemo(()=>[...items].sort((a,b)=>a.date.localeCompare(b.date)),[items]);
 const upcoming=sorted.filter(e=>daysUntil(e.date)>=0);
 const passed=sorted.filter(e=>daysUntil(e.date)<0);
 function submit(ev){ev.preventDefault();if(!form.title.trim()||!form.date)return;const item={...form,id:editing??Date.now(),title:form.title.trim(),topics:form.topics.trim()};setItems(curr=>editing===null?[...curr,item]:curr.map(e=>e.id===editing?item:e));setForm(blank);setEditing(null)}
 function edit(e){setEditing(e.id);setForm({subject:e.subject||"",title:e.title,date:e.date,time:e.time||"",location:e.location||"",topics:e.topics||""})}
 function remove(id){if(window.confirm("Delete this exam?"))setItems(curr=>curr.filter(e=>e.id!==id))}
 return <div className="feature-page"><div className="subjects-header"><div><p className="welcome">BE READY, NOT RUSHED</p><h1 className="page-title">🎓 Exam Centre</h1><p className="page-description">Record exam dates, locations, and revision topics. Your countdowns update automatically.</p></div></div>
 <div className="feature-stats"><div><span>Upcoming exams</span><strong>{upcoming.length}</strong></div><div><span>Past exams</span><strong>{passed.length}</strong></div><div><span>Next exam</span><strong>{upcoming[0]?daysUntil(upcoming[0].date)===0?"Today":daysUntil(upcoming[0].date)+" days":"—"}</strong></div></div>
 <section className="panel feature-form"><h2>{editing===null?"Add an exam":"Edit exam"}</h2><form onSubmit={submit}><div className="feature-form-grid"><label>Exam name<input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="e.g. Database Management" required maxLength={120}/></label><label>Subject<select value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})}><option value="">Select subject</option>{subjects.map(s=><option key={s.id} value={s.name}>{s.name}</option>)}</select></label><label>Exam date<input type="date" min={editing===null?getLocalDateString():undefined} value={form.date} onChange={e=>setForm({...form,date:e.target.value})} required/></label><label>Time<input type="time" value={form.time} onChange={e=>setForm({...form,time:e.target.value})}/></label><label>Venue<input value={form.location} onChange={e=>setForm({...form,location:e.target.value})} placeholder="Room / hall"/></label><label>Revision topics<input value={form.topics} onChange={e=>setForm({...form,topics:e.target.value})} placeholder="Comma-separated topics"/></label></div><div className="feature-actions"><button className="primary-button">{editing===null?"Add exam":"Save exam"}</button>{editing!==null&&<button type="button" className="secondary-button" onClick={()=>{setEditing(null);setForm(blank)}}>Cancel</button>}</div></form></section>
 <div className="feature-list-heading"><h2>Exam schedule</h2><span className="muted-copy">{upcoming.length} upcoming · {passed.length} past</span></div>
 {sorted.length?<div className="feature-list">{sorted.map(e=>{const days=daysUntil(e.date);return <article className="panel feature-row" key={e.id}><div className={days<0?"exam-countdown past":"exam-countdown"}><strong>{days<0?Math.abs(days):days}</strong><span>{days<0?"days ago":days===0?"today":"days left"}</span></div><div className="feature-row-main"><h3>{e.title}</h3><p>{e.subject||"No subject"} · {new Date(e.date+"T00:00:00").toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric",year:"numeric"})}{e.time?" · "+e.time:""}</p>{e.location&&<small>📍 {e.location}</small>}{e.topics&&<small>Revision: {e.topics}</small>}</div><div className="feature-row-actions"><button onClick={()=>edit(e)}>Edit</button><button onClick={()=>remove(e.id)}>Delete</button></div></article>})}</div>:<div className="panel assignment-empty"><span>🎯</span><h3>No exams added yet</h3><p>Add your exam schedule to keep revision dates visible.</p></div>}
 </div>
}
export default Exams;