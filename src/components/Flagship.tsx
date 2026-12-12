import Link from "next/link";
import { courses } from "@/data/video-courses";

function Terrain(){
 const lines=Array.from({length:66},(_,j)=>{
  const d=Array.from({length:151},(_,i)=>{
   const x=i*5-20, z=j/65;
   const peak=(at:number,width:number)=>Math.exp(-(((x-at)/width)**2));
   const y=300+z*193-170*peak(210+z*180,88+40*z)*(1-z)-215*peak(470+z*130,94+50*z)
    -72*peak(340-z*220,90)*z+Math.sin(x/44+z*8)*12;
   return (i?"L":"M")+x+" "+y.toFixed(1);
  }).join("");
  return <path key={j} d={d+"V540H-20Z"} fill={j<22?"#fff3e8":j<46?"#ffd3b9":"#ec4554"} stroke={j<24?"#ff7351":j<45?"#dc1943":"#79032d"} strokeWidth={1.2+j*.009}/>;
 });
 return <svg className="fp-art" aria-hidden="true" viewBox="0 0 700 490" preserveAspectRatio="xMidYMid slice">
  <defs><linearGradient id="dawn" x2="0" y2="1"><stop stopColor="#ff6034"/><stop offset="1" stopColor="#ffca84"/></linearGradient></defs>
  <circle cx="359" cy="172" r="120" fill="url(#dawn)"/>{lines}
 </svg>;
}

export function Flagship({home=false}:{home?:boolean}){
 const modules=courses.hft.modules;
 return <section className="fp-hero">
   <Terrain/>
   <div className="fp-copy">
    <span className="overline">Flagship video course · Coming soon</span>
    <h1>HFT C++<br/><em>Engineering</em></h1>
    <p>Learn to write correct C++, measure it in nanoseconds and explain every decision in a trading systems interview.</p>
    <div className="studio-actions">
     <Link className="action" href={home?"/courses/hft":"#guided"}>{home?"Explore the course":"Join the waitlist"}</Link>
     <Link href={home?"/courses/hft#guided":"#syllabus"}>{home?"Join the waitlist":"Browse syllabus"}</Link>
    </div>
    <small>{modules.length} subjects · {modules.flatMap(m=>m.lessons).length} planned video lessons</small>
   </div>
 </section>;
}

export function SubjectLinks(){
 return <section className="subjects">
  <span className="overline">HFT C++ Engineering</span>
  <h2>Browse by subject</h2>
  <div>{courses.hft.modules.map((m,i)=><Link key={m.name} href={"/courses/hft?module="+(i+1)+"#syllabus"}>
   <span>{m.name}</span><small>{m.lessons.length} lessons</small>
  </Link>)}</div>
 </section>;
}
