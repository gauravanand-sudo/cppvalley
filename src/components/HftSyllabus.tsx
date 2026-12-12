"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

type Lecture = {
  id:string; week:number; title:string; video?:string;
  topics:{id:string;name:string;kind:string}[];
};
type Subject = {name:string;lessons:Lecture[]};
type Props = {modules:Subject[];unit:number;lesson:number};
const num=(n:number)=>String(n).padStart(2,"0");

function Chevron(){
 return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="m5 8 5 5 5-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

export function HftSyllabus({modules,unit,lesson}:Props){
 const found=modules.findIndex(m=>m.lessons.some(l=>l.week===lesson));
 const [index,setIndex]=useState(found>=0?found:modules[unit-1]?unit-1:0);
 const [search,setSearch]=useState("");
 const [open,expand]=useState(found>=0?lesson:0);
 const selected=modules[index];
 const term=search.trim().toLowerCase();
 const all=modules.flatMap(m=>m.lessons.map(l=>({...l,subject:m.name})));
 const rows=term?all.filter(l=>[l.title,l.subject,"lecture "+num(l.week),...l.topics.map(t=>t.name)].some(t=>t.toLowerCase().includes(term))):all.filter(l=>l.subject===selected.name);
 useEffect(()=>{
   if(found>=0 && window.location.hash!=="#guided"){
    document.getElementById("week-"+lesson)?.scrollIntoView({block:"start"});
   }
 },[found,lesson]);
 function choose(i:number){
   setSearch("");setIndex(i);expand(0);
   window.history.replaceState(null,"","/courses/hft?module="+(i+1)+"#syllabus");
   document.getElementById("syllabus")?.scrollIntoView({block:"start"});
 }
 function toggle(n:number){
   const next=open===n?0:n;
   expand(next);
   if(!term)window.history.replaceState(null,"","/courses/hft?"+(next?"week="+next:"module="+(index+1))+"#syllabus");
 }
 return <>
  <div className="lc-head">
   <div><div className="lc-crumb"><Link href="/">CppValley</Link><span>/</span> Lecture catalogue</div>
    <h1>HFT C++ Engineering</h1>
    <div className="lc-meta"><span>{modules.length} subjects</span><span>{all.length} lectures</span><span>Videos in development</span></div>
   </div>
   <a href="#guided" className="action">Join the waitlist</a>
  </div>
  <div className="lc-layout" id="syllabus">
   <aside className="lc-side">
    <h2>Subjects</h2>
    {modules.map((m,i)=><button type="button" key={m.name} aria-pressed={!term&&index===i} onClick={()=>choose(i)}>
     <span>{m.name}</span><small>{m.lessons.length}</small>
    </button>)}
   </aside>
   <div className="lc-main">
    <div className="lc-mobile"><select aria-label="Subject" value={index} onChange={e=>choose(Number(e.target.value))}>
     {modules.map((m,i)=><option key={m.name} value={i}>{m.name} ({m.lessons.length})</option>)}
    </select><Chevron/></div>
    <label className="lc-search">
     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
     <input aria-label="Search all lectures and topics" type="search" placeholder="Search all lectures and topics" value={search} onChange={e=>{setSearch(e.target.value);expand(0)}}/>
    </label>
    <div className="lc-title"><h2>{term?"Search results":selected.name}</h2><small aria-live="polite">{rows.length} {rows.length===1?"lecture":"lectures"}</small></div>
    {!rows.length&&<div className="lc-empty">No lectures found. <button type="button" onClick={()=>setSearch("")}>Clear search</button></div>}
    <div className="lc-list">
     {rows.map(l=><article key={l.id} id={"week-"+l.week} className={open===l.week?"lc-open":""}>
      <h3><button type="button" aria-expanded={open===l.week} aria-controls={"topics-"+l.week} onClick={()=>toggle(l.week)}>
       <span className="lc-num">{num(l.week)}</span>
       <span className="lc-name">{term&&<small>{l.subject}</small>}{l.title}</span>
       <small>{l.topics.length} {l.topics.length===1?"topic":"topics"}</small><Chevron/>
      </button></h3>
      <div id={"topics-"+l.week} hidden={open!==l.week} className="lc-topics">
       {open===l.week&&l.video&&/^[\w-]{11}$/.test(l.video)&&<iframe title={l.title} src={"https://www.youtube-nocookie.com/embed/"+l.video} allowFullScreen/>}
       <ul>{l.topics.map(t=><li key={t.id}>{t.name}{t.kind!=="Core"&&<small> · {t.kind}</small>}</li>)}</ul>
      </div>
     </article>)}
    </div>
    {!term&&index+1<modules.length&&<button className="lc-next" type="button" onClick={()=>choose(index+1)}>Next subject · {modules[index+1].name}</button>}
   </div>
  </div>
 </>;
}
