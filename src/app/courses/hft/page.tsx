import { Course } from "@/components/Studio";
export const metadata={title:"HFT C++ Engineering · Flagship Video Course",description:"Explore Modern C++, concurrency, lock-free algorithms, low-latency trading and systems interviews by subject.",alternates:{canonical:"/courses/hft"}};
export default async function Page({searchParams}:{searchParams:Promise<{module?:string;week?:string}>}){
 const q=await searchParams;
 return <Course id="hft" unit={Number(q.module)||1} lesson={Number(q.week)||0}/>;
}
