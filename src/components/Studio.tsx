import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { type Track } from "@/data/studio";
import { Interest } from "./Tracker";

import { Flagship, SubjectLinks } from "./Flagship";
import { HftSyllabus } from "./HftSyllabus";
import { curriculum } from "@/data/flagship";
import { courses } from "@/data/video-courses";
import { VideoSyllabus } from "./VideoSyllabus";

export function StudioHome(){
 return <><SiteHeader/><main className="studio fp">
  <Flagship home/>
  <SubjectLinks/>
  <div className="studio-row"><div><h2>Try the practice bank</h2><p>Run C++ problems, work through timed sets and review your mistakes.</p></div><Link href="/problems">Coding & CP</Link></div>
  <div className="studio-row ai"><div><span className="overline">Also in development</span><h2>AI Systems & Architecture</h2><p>Study GPU inference, retrieval and production AI design.</p></div><Link href="/courses/ai">View AI course</Link></div>
 </main><SiteFooter/></>;
}

export function Course({id,unit=1,lesson=0}:{id:Track;unit?:number;lesson?:number}){
 const t=courses[id];
 return <><SiteHeader/><main className={id==="hft"?"studio fp":"studio course ai"}>
  {id==="hft"?<>
   <Flagship/>
   <HftSyllabus modules={curriculum} unit={unit} lesson={lesson}/>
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
  <div className="studio-row"><Link href="/">CppValley home</Link><Link href="/problems">Coding & CP</Link></div>
 </main><SiteFooter/></>;
}
