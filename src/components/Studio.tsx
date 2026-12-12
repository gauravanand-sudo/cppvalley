import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ids, type Track } from "@/data/studio";
import { Interest } from "./Tracker";

function Illustration({id}:{id:Track}){
  const hft=id==="hft";
  return <svg className="studio-art" aria-hidden="true" viewBox="0 0 520 148" preserveAspectRatio="xMidYMid slice">
    {hft ? Array.from({length:48},(_,i)=>{
      const y=82-19*Math.sin(i*.25)-12*Math.cos(i*.58)-i*.54;
      const h=11+18*Math.abs(Math.sin(i*1.2));
      return <g key={i} transform={"translate("+(i*11+2)+" "+y+")"} stroke="currentColor" opacity={.36+.63*i/48}>
       <path d={"M0 -"+h+"V"+h}/><rect x="-3" y={-h*.52} width="6" height={h*1.04} fill={i%3===0?"white":"currentColor"}/>
      </g>;
    }) : Array.from({length:32},(_,i)=><path key={i} d={"M-5 "+(43+i*3)+" C140 "+(180-i*4)+" 165 "+(-89+i*5)+" 285 "+(57+i*2)+" S430 "+(145-i*6)+" 530 "+(26+i*3)} fill="none" stroke="currentColor" opacity={.35+i*.018}/>)}
  </svg>;
}

import { courses, released } from "@/data/video-courses";
import { VideoSyllabus } from "./VideoSyllabus";

export function StudioHome(){
 return <><SiteHeader/><main className="studio">
   <div className="studio-intro"><span className="overline">CppValley / Video courses</span>
     <h1>From first principles<br/>to <em>production.</em></h1>
     <p>Two video courses for engineers who want to understand how systems work, explain difficult tradeoffs and prepare for technical interviews.</p>
   </div>
   <div className="studio-grid">{ids.map(id=>{
     const t=courses[id], available=released(id).length;
     return <article key={id} className={"studio-card "+id}>
       <Illustration id={id}/>
       <div className="studio-pad">
         <span className="overline">Video course · {t.modules.length} modules</span>
         <h2>{t.title}</h2><p>{t.intro}</p>
         <div className="studio-actions"><Link className="action" href={"/courses/"+id}>{available?"Watch preview":"View syllabus"}</Link><Link href={"/courses/"+id+"#guided"}>Join waitlist</Link></div>
       </div>
     </article>;
   })}</div>
   <div className="studio-row"><div><h2>Coding & competitive programming</h2><p>Practise C++ problems and timed contests alongside either course.</p></div><Link href="/problems">Open practice</Link></div>
 </main><SiteFooter/></>;
}

export function Course({id}:{id:Track}){
 const t=courses[id];
 return <><SiteHeader/><main className={"studio course "+id}>
  <span className="overline">Video course · In development</span>
  <h1>{t.title}</h1><p>{t.intro}</p><p className="fine">{t.audience}</p>
  <div className="studio-actions"><a className="action" href="#guided">Join the waitlist</a><a href="#syllabus">Explore {t.modules.length} modules</a></div>
  <VideoSyllabus id={id}/>
  <section id="guided" className="studio-card studio-pad"><span className="overline">Course waitlist</span>
    <h2>Get the launch announcement</h2><p>Join the list for {t.title}. We’ll email you the release date and price when enrollment opens. No payment today.</p>
    <Interest id={id}/>
  </section>
  <div className="studio-row"><Link href="/">Both courses</Link><Link href="/problems">Coding & CP</Link></div>
 </main><SiteFooter/></>;
}
