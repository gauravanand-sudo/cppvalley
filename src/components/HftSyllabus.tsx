"use client";
import Link from "next/link";

import { useEffect, useState } from "react";
import type { curriculum } from "@/data/flagship";
import { previews, released } from "@/data/video-courses";

const key="cppvalley-hft-assessment-v1";
const num=(n:number)=>String(n).padStart(2,"0");
export function HftSyllabus({modules,unit,lesson}:{modules:typeof curriculum;unit:number;lesson:number}){
 const found=modules.findIndex(m=>m.lessons.some(l=>l.week===lesson));
 const idx=found>=0?found:unit-1;
 useEffect(()=>{
  if(modules[idx] && window.location.hash==="#syllabus")document.getElementById(found>=0?"week-"+lesson:"unit-"+(idx+1))?.scrollIntoView();
 },[idx,modules,lesson,found]);
 const [done,setDone]=useState<string[]>([]);
 const [err,setErr]=useState(false);
 const [selected,select]=useState(released("hft")[0]?.id);
 const current=released("hft").find(l=>l.id===selected);
 useEffect(()=>{
  try{
   const data=JSON.parse(localStorage.getItem(key)||"[]");
   if(Array.isArray(data))setDone(modules.map(m=>m.name).filter(n=>data.includes(n)));
  }catch{setErr(true)}
 },[modules]);
 function toggle(name:string){
   const next=done.includes(name)?done.filter(n=>n!==name):[...done,name];
   setDone(next);
   try{localStorage.setItem(key,JSON.stringify(next));setErr(false)}catch{setErr(true)}
 }
 return <section id="syllabus" className="fp-lessons">
  {current&&<div id="preview"><span className="overline">Course preview</span><h2>{current.title}</h2>
    <iframe title={current.title} key={current.id} src={"https://www.youtube-nocookie.com/embed/"+previews[current.id]} allowFullScreen/></div>}
  <span className="overline">Course syllabus</span>
  <h2>Browse by subject</h2>
  <p>The video lessons are in development. You can already solve the coding problems, open the project briefs and try the interview prompts. Open a lesson for its topic list and implementation exercise. Reference and review topics are marked separately.</p>
  <div className="fp-meta">31 coding problems · 28 project briefs · 6 mock interviews</div>
  <div className="fp-progress"><small role="status">{done.length} / {modules.length} checkpoints passed · {err?"Unable to save":"Saved on this device"}</small>
  <progress aria-label="Self-assessed modules" max={modules.length} value={done.length}/></div>
  <div className="syllabus" key={idx+"-"+lesson}>
   {modules.map((m,i)=><details key={m.name} id={"unit-"+(i+1)} open={i===(modules[idx]?idx:0)}>
    <summary><span>{done.includes(m.name)?"✓":num(i+1)}</span>{m.name}</summary>
    <div className="fp-unit">
     <div><h3>Planned video lessons</h3>{m.lessons.map(l=>
      <details className="topic-list" id={"week-"+l.week} key={l.id} open={l.week===(found>=0?lesson:m.lessons[0].week)}>
       <summary><span>{num(l.week)}</span>{l.title}</summary>
       {released("hft").some(v=>v.id===l.id)&&<a href="#preview" onClick={()=>select(l.id)}>Play preview</a>}
       <ul>{l.topics.map(t=><li key={t.id}>{t.name}{t.kind!=="Core"&&<small> · {t.kind}</small>}</li>)}</ul>
       <p><strong>Apply it</strong> · {l.lab}</p>
      </details>)}</div>
     <div><h3>Implementation practice</h3>
      {m.problems.map(p=><Link key={p.slug} href={"/problems/"+p.slug}>{p.title}</Link>)}
      <h3>Project briefs</h3>
      {m.projects.map((p,j)=><Link key={p.id} href={"/courses/hft/projects/"+p.id+"?module="+(i+1)}>{j?"Stretch · ":""}{p.title}</Link>)}
     </div>
    </div>
    <div className="fp-check">
      <strong>Interview checkpoint</strong>
      <p>{m.proof}</p><p><b>{m.question}</b></p>
      {m.mock&&<details><summary>Mock interview · {m.mock.title} · {m.mock.duration}</summary><p>{m.mock.format}</p><ol>{m.mock.tasks.map(t=><li key={t}>{t}</li>)}</ol><p>Score each area from 1 to 5. {m.mock.score}.</p></details>}
      <label><input type="checkbox" checked={done.includes(m.name)} onChange={()=>toggle(m.name)}/>I passed the edge cases and defended my answer without hints.</label>
    </div>
   </details>)}
  </div>
 </section>;
}
