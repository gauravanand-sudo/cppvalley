import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Tracker } from "@/components/Tracker";
import { runnableProblems } from "@/data/problem-bank";

export const metadata={title:"Coding & Competitive Programming",description:"A shared coding schedule, contest practice and runnable C++ challenges.",alternates:{canonical:"/problems"}};
export default function Page(){
 return <><SiteHeader/><main className="studio course">
   <span className="overline">Shared practice</span>
   <h1>Coding & CP</h1>
   <p>Use this schedule once across both projects. Spend 30 minutes solving, then 15 minutes testing and explaining your approach.</p>
   <div className="studio-actions"><a className="action" href="#bank">Run C++ problems</a><a href="#tracker">Practice schedule</a></div>
   <Tracker id="coding"/>
   <section id="bank"><span className="overline">CppValley judge</span><h2>{runnableProblems.length} runnable C++ problems</h2>
    {Array.from(new Set(runnableProblems.map(p=>p.category))).map(category=><details key={category}><summary>{category}</summary>
      {runnableProblems.filter(p=>p.category===category).map(p=><div className="studio-row" key={p.slug}><Link href={"/problems/"+p.slug}>{p.title}</Link><small>{p.difficulty}</small></div>)}
    </details>)}
   </section>
 </main><SiteFooter/></>;
}
