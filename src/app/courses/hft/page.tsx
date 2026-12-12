import { Course } from "@/components/Studio";
export const metadata = {title:"HFT C++ Engineering · Flagship Video Course",description:"Learn C++ from the first compile through performance engineering, trading systems and technical interviews. Explore 56 planned lessons, linked problems and project briefs.",alternates:{canonical:"/courses/hft"}};
export default async function Page({searchParams}:{searchParams:Promise<{module?:string}>}){
 const unit=Number((await searchParams).module)||1;
 return <Course id="hft" unit={unit}/>;
}
