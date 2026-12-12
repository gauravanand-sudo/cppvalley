"use client";

import { useState } from "react";
import type { Track } from "@/data/studio";
import { courses, previews, released } from "@/data/video-courses";

export function VideoSyllabus({id}:{id:Track}){
 const available=released(id);
 const [selected,select]=useState(available[0]?.id);
 const lesson=available.find(l=>l.id===selected);
 const modules=courses[id].modules;
 return <section id="syllabus">
   {lesson && <div id="preview">
     <span className="overline">Free video preview</span>
     <h2>{lesson.title}</h2>
     <iframe key={lesson.id} title={lesson.title} src={"https://www.youtube-nocookie.com/embed/"+previews[lesson.id]} allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen/>
   </div>}
   <h2>Course syllabus</h2>
   <p className="fine">{modules.reduce((n,m)=>n+m.lessons.length,0)} planned video lessons · {available.length?available.length+" free previews":"First recording coming soon"}</p>
   <div className="syllabus">{modules.map((m,i)=>
    <details key={m.name} open={i===0}>
     <summary><span>{String(i+1).padStart(2,"0")}</span>{m.name}</summary>
     <ol>{m.lessons.map(l=><li key={l.id}>
      {available.some(a=>a.id===l.id)?<a href="#preview" onClick={()=>select(l.id)}>Play preview · {l.title}</a>:l.title}
     </li>)}</ol>
    </details>)}</div>
 </section>;
}
