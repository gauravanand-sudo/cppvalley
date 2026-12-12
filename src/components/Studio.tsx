import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { tracks, ids, type Track } from "@/data/studio";
import { Tracker, Interest } from "./Tracker";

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

export function StudioHome(){
 return <><SiteHeader/><main className="studio">
   <div className="studio-intro"><span className="overline">CppValley / Project courses</span>
     <h1>Build a system you<br/>can <em>defend.</em></h1>
     <p>Pick one project. Follow a daily build plan. Walk into your next interview with working code and measurements you can explain.</p>
   </div>
   <div className="studio-grid">{ids.map(id=>{
     const t=tracks[id];
     return <article key={id} className={"studio-card "+id}>
       <Illustration id={id}/>
       <div className="studio-pad">
         <span className="overline">{t.label} · 4 weeks</span>
         <h2>{t.title}</h2><p>{t.intro}</p>
         <div className="studio-actions"><Link className="action" href={"/courses/"+id}>Start free lab</Link><Link href={"/courses/"+id+"#tracker"}>Open tracker</Link></div>
       </div>
     </article>;
   })}</div>
   <div className="studio-row"><div><h2>Practise alongside your project</h2><p>One coding schedule for both tracks, with C++ problems and timed contests.</p></div><Link href="/problems">Coding & CP</Link></div>
   <div className="studio-row"><div><h2>Inside CppValley</h2><p>Watch C++ ownership, cache behaviour and concurrency explained in code.</p></div><Link href="/videos">Watch lessons</Link></div>
   <p className="fine">Both trackers and first labs are free. Guided courses are in development.</p>
 </main><SiteFooter/></>;
}

export function Course({id}:{id:Track}){
 const t=tracks[id];
 return <><SiteHeader/><main className={"studio course "+id}>
  <span className="overline">{t.label} / Project course</span>
  <h1>{t.title}</h1><p>{t.intro}</p><p className="fine">{t.tools} · 28 daily tasks</p>
  <div className="studio-actions"><a className="action" href="#lab">Try the free lab</a><a href="#tracker">Daily tracker</a><a href="#guided">Guided course</a></div>
  <section className="studio-card studio-pad" id="lab">
   <span className="overline">Day 1 · Free lab</span><h2>{t.sample}</h2>
   <p>{t.question}</p><pre><code>{t.code}</code></pre>
   <p>{t.check}</p><details><summary>Check your reasoning</summary><p>{t.answer}</p></details>
   {id==="hft"&&<a href="https://www.youtube.com/watch?v=0wb01KTkKDo">Watch CppValley build unique_ptr on YouTube</a>}
  </section>
  <Tracker id={id}/>
  <section id="guided" className="studio-card studio-pad"><span className="overline">Planned paid course</span>
    <h2>Build it with a guide</h2><p>{t.pitch}</p><p>The tracker is yours to use now. Join the interest list for a launch email with the price and syllabus. No payment today.</p>
    <Interest id={id}/>
  </section>
  <div className="studio-row"><Link href="/problems">Coding & CP</Link><Link href={id==="hft"?"/hft-interview-prep":"/practice-labs"}>{id==="hft"?"HFT interview practice":"GPU & AI lab briefs"}</Link></div>
 </main><SiteFooter/></>;
}
