"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { tracks, channel, drills, type Track } from "@/data/studio";
import { getSupabaseClient } from "@/lib/supabase-client";

type Log = { done: number[]; notes: Record<number,string> };
export function Tracker({id}:{id:Track|"coding"}){
 const key="cv-studio-v1-"+id;
 const [log,setLog]=useState<Log>({done:[],notes:{}});
 const [week,setWeek]=useState(0);
 const [status,setStatus]=useState("Loading tracker…");
 useEffect(()=>{
   try{
     const saved=localStorage.getItem(key);
     const value:Log=saved?JSON.parse(saved):{done:[],notes:{}};
     if(!Array.isArray(value.done)||!value.notes) throw Error();
     setLog(value);
     const next=Array.from({length:28},(_,i)=>i).find(i=>!value.done.includes(i));
     setWeek(Math.floor((next??27)/7));
     setStatus("Saved in this browser");
   }catch{setStatus("Storage unavailable. Copy your notes before leaving.")}
 },[key]);
 function save(value:Log){
   setLog(value);
   try{localStorage.setItem(key,JSON.stringify(value));setStatus("Saved in this browser")}
   catch{setStatus("Could not save. Copy your notes before leaving.")}
 }
 return <section id="tracker" className="studio-tracker">
  <div className="studio-row"><h2>{id==="coding"?"Coding & CP":"Daily tracker"}</h2><strong>{log.done.length} / 28 days</strong></div>
  <progress max={28} value={log.done.length} aria-label="Days complete"/>
  <div className="studio-weeks">{[0,1,2,3].map(i=><button key={i} aria-pressed={week===i} onClick={()=>setWeek(i)}>Week {i+1}</button>)}</div>
  <h3>{id==="coding"?["Hash maps","Sets & arrays","In-place arrays","Prefix sums"][week]:tracks[id].weeks[week][0]}</h3>
  {Array.from({length:7},(_,j)=>{
    const day=week*7+j, done=log.done.includes(day), drill=drills[week*4+j];
    return <div key={day} className="studio-task">
      <input type="checkbox" id={key+day} checked={done} onChange={()=>save({...log,done:done?log.done.filter(d=>d!==day):[...log.done,day]})}/>
      <label htmlFor={key+day}>Day {day+1}</label>
      <div>{id!=="coding"?tracks[id].weeks[week][j+1]:j<4?<a href={"https://leetcode.com/problems/"+drill[1]+"/"} target="_blank" rel="noreferrer">{drill[0]} · LeetCode</a>:j===4?<a href="https://cses.fi/problemset/" target="_blank" rel="noreferrer">Solve one unseen CSES problem in 35 minutes</a>:j===5?<a href="https://codeforces.com/contests" target="_blank" rel="noreferrer">Run a virtual Codeforces round or a 60-minute subset</a>:"Re-solve the first miss without hints. Log the invariant and complexity."}</div>
    </div>;
  })}
  <label className="studio-note">Week {week+1} evidence
    <textarea value={log.notes[week]||""} placeholder="Commit URL, test result or mistake to revisit" onChange={e=>save({...log,notes:{...log.notes,[week]:e.target.value}})}/>
  </label>
  <small role="status">{status} · Separate from account progress</small>
 </section>;
}

export function Interest({id}:{id:Track}){
 const client=getSupabaseClient();
 const key="cppvalley_"+id+"_video_interest";
 const [mode,setMode]=useState<"check"|"guest"|"joined"|"open"|"busy"|"failed">("check");
 useEffect(()=>{
   if(!client)return;
   let active=true;
   client.auth.getUser().then(({data})=>{
     if(active)setMode(!data.user?"guest":data.user.user_metadata[key]===true?"joined":"open");
   }).catch(()=>{if(active)setMode("failed")});
   return ()=>{active=false};
 },[client,key]);
 async function toggle(){
   if(!client)return;
   const join=mode!=="joined";
   setMode("busy");
   try{
     const {data,error}=await client.auth.updateUser({data:{[key]:join}});
     if(error||data.user?.user_metadata[key]!==join)throw Error();
     setMode(join?"joined":"open");
   }catch{setMode("failed")}
 }
 if(!client)return <a href={channel}>Follow course releases on YouTube</a>;
 if(mode==="guest")return <Link className="action" href={"/login?track="+id}>Sign in to join the waitlist</Link>;
 if(mode==="failed")return <p role="alert">Could not verify your preference. Reload to retry or <a href={channel}>follow on YouTube</a>.</p>;
 return <div aria-live="polite">{mode==="joined"&&<p>You are on the {tracks[id].label} interest list.</p>}<button className="action" disabled={mode==="busy"||mode==="check"} onClick={toggle}>{mode==="joined"?"Leave interest list":mode==="open"?"Email me at launch":mode==="busy"?"Saving…":"Checking account…"}</button></div>;
}
