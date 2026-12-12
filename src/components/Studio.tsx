import { CareerTargets } from "./CareerTargets";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { type Track } from "@/data/studio";
import { Interest } from "./Tracker";

import { Flagship, SubjectLinks } from "./Flagship";
import { HftSyllabus } from "./HftSyllabus";
import plan from "@/data/hft-plan.json";
import { courses, previews } from "@/data/video-courses";
import { VideoSyllabus } from "./VideoSyllabus";

export function StudioHome(){
 return <><SiteHeader/><main className="studio fp">
  <Flagship home/>
  <CareerTargets/>
  <SubjectLinks/>
  <div className="studio-row ai"><div><span className="overline">Also in development</span><h2>AI Systems & Architecture</h2><p>Study GPU inference, retrieval and production AI design.</p></div><Link href="/courses/ai">View AI course</Link></div>
 </main><SiteFooter/></>;
}

export function Course({id,unit=1,lesson=0}:{id:Track;unit?:number;lesson?:number}){
 const t=courses[id];
 return <><SiteHeader/><main className={id==="hft"?"studio lectures":"studio course ai"}>
  {id==="hft"?<>
   <HftSyllabus key={unit+"-"+lesson} modules={plan.map(m=>({name:m.name,lessons:m.lessons.map(l=>({id:l.id,title:l.title,week:l.week,topics:l.topics,video:previews[l.id]}))}))} unit={unit} lesson={lesson}/>
  </>:<>
  <span className="overline">Video course · In development</span>
  <h1>{t.title}</h1><p>{t.intro}</p><p className="fine">{t.audience}</p>
  <div className="studio-actions"><a className="action" href="#guided">Join the waitlist</a><a href="#syllabus">Explore {t.modules.length} modules</a></div>
  <VideoSyllabus id={id}/>
  </>}
  <section id="guided" className="studio-card studio-pad"><span className="overline">Course waitlist</span>
    <h2>Get the launch announcement</h2><p>Join the list for {t.title}. We’ll email you the release date and price when enrollment opens. No payment today.</p>
    <Interest id={id}/>
  </section>

 </main><SiteFooter/></>;
}
