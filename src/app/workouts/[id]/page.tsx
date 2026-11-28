"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { CalendarPlus, Bookmark, Clock3, Flame, Star, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import useFitLog from "@/hooks/useFitLog";
import type { Workout } from "@/types/workout";
import { extractWorkout } from "@/lib/api";
import Image from "next/image";

function WorkoutDetailsContent(){
 const {id}=useParams<{id:string}>(); const [item,setItem]=useState<Workout|null>(null); const [loading,setLoading]=useState(true); const {addToPlan,saveWorkout,isInPlan,isSaved}=useFitLog();
 useEffect(()=>{let alive=true;fetch(`https://api.abcz.workers.dev/api/fitlog/${id}`).then(r=>{if(!r.ok)throw Error();return r.json()}).then(d=>{const v=extractWorkout(d);if(alive)setItem(v)}).catch(()=>{if(alive)setItem(null)}).finally(()=>alive&&setLoading(false));return()=>{alive=false}},[id]);
 if(loading)return <main className="page-wrap"><div className="loading-state">Loading workout...</div></main>;
 if(!item)return <main className="page-wrap"><div className="loading-state">Workout not found. <Link href="/">Back to library</Link></div></main>;
 const categories: string[] = Array.isArray(item.category) ? item.category : typeof item.category === "string" ? [item.category] : [];
 return <main className="page-wrap"><Link href="/" className="back-link"><ArrowLeft size={16}/> Back to library</Link><section className="detail-layout"><div className="detail-photo"><Image src={item.image||"https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1000&q=85"} alt={item.name} fill sizes="(max-width: 700px) 100vw, 50vw" unoptimized/></div><div className="detail-copy"><span className="eyebrow">WORKOUT DETAILS</span><h1>{item.name}</h1><p className="detail-description">{item.description||"Build strength and consistency with this focused movement."}</p><div className="tag-row">{categories.map(c=><span key={c} className="tag">{c}</span>)}</div><div className="detail-stats">{[["EQUIPMENT",item.equipment],["DIFFICULTY",item.difficulty],["SETS",item.sets],["REPS",item.reps],["DURATION",item.duration?`${item.duration} min`:null],["CALORIES",item.calories?`${item.calories} kcal`:null],["RATING",item.rating]].map(([k,v])=><div key={String(k)}><span>{k}</span><b>{v??"—"}</b></div>)}</div><h2>INSTRUCTIONS</h2><ol className="instructions">{(item.instructions?.length?item.instructions:["Set up with a stable stance and controlled posture.","Perform each repetition with a smooth, deliberate motion.","Keep your core engaged throughout the movement.","Return to the starting position and repeat."]).map((s,i)=><li key={i}>{s}</li>)}</ol><div className="detail-actions"><button className="primary-button" onClick={()=>toast[addToPlan(item)?"success":"error"](isInPlan(item.id)?"Already in your plan":"Added to today's plan")}><CalendarPlus size={15}/> {isInPlan(item.id)?"In today's plan":"Add to today's plan"}</button><button className="secondary-button" onClick={()=>toast[saveWorkout(item)?"success":"error"](isSaved(item.id)?"Already saved":"Saved for later")}><Bookmark size={15}/>{isSaved(item.id)?"Saved":"Save for later"}</button></div><div className="quick-meta"><span><Clock3/> {item.duration??0} min</span><span><Flame/> {item.calories??0} kcal</span><span><Star/> {item.rating??"—"}</span></div></div></section></main>
}

export default function WorkoutDetailsPage(){
 return <Suspense fallback={<main className="page-wrap"><div className="loading-state">Loading workout...</div></main>}><WorkoutDetailsContent /></Suspense>;
}
