import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { curriculum } from "@/data/flagship";
import { hftProjects } from "@/data/hft-interview-prep";

type Props={params:Promise<{id:string}>;searchParams:Promise<{module?:string}>};
export async function generateMetadata({params}:Props){
 const {id}=await params;
 const p=hftProjects.find(x=>x.id===id);
 return {title:p?.title,description:p?.brief,alternates:{canonical:"/courses/hft/projects/"+id}};
}
export default async function Page({params,searchParams}:Props){
 const {id}=await params;
 const p=hftProjects.find(x=>x.id===id);
 if(!p)notFound();
 const requested=Number((await searchParams).module)-1;
 const related=curriculum.filter(m=>m.projects.some(x=>x.id===id));
 const m=related.find(x=>x===curriculum[requested])||related[0];
 const url="/courses/hft?module="+(curriculum.indexOf(m)+1)+"#syllabus";
 return <><SiteHeader/><main className="studio course">
  <Link href={url}>HFT C++ Engineering / {m.name}</Link>
  <h1>{p.title}</h1><p>{p.brief}</p>
  <section className="studio-card studio-pad">
   <span className="overline">Project brief</span>
   <h2>What to build</h2><ul>{p.deliverables.map(x=><li key={x}>{x}</li>)}</ul>
   <h2>Acceptance tests</h2><ul>{p.acceptance.map(x=><li key={x}>{x}</li>)}</ul>
   <h2>Interview question</h2><p>{p.defense}</p>
   <details><summary>Stretch exercise</summary><p>{p.stretch}</p></details>
   <Link className="action" href={url}>Return to module</Link>
  </section>
 </main><SiteFooter/></>;
}
