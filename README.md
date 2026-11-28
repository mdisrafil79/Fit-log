workout




my plan

"use client";
import { useState } from "react";
import Link from "next/link";
import { Check, Clock3, Flame, Trash2 } from "lucide-react";
import useFitLog from "@/hooks/useFitLog";
import type { PlannedWorkout } from "@/types/workout";

export default function MyPlanPage(){
 const {plan,saved,markAsDone,removeFromPlan,removeFromSaved}=useFitLog();const [tab,setTab]=useState<"plan"|"saved">("plan");const rows=tab==="plan"?plan:saved;
 const minutes=plan.reduce((n,w)=>n+(Number(w.duration)||0),0),calories=plan.reduce((n,w)=>n+(Number(w.calories)||0),0);
 return <main className="page-wrap plan-page"><header className="plan-heading"><span className="eyebrow">YOUR TRAINING</span><h1>MY PLAN</h1><p>Cap of five lifts for today. Finish them, then load more.</p></header><section className="metric-strip"><div><span>Exercises</span><b>{plan.length}</b></div><div><span>Minutes</span><b>{minutes}</b></div><div><span>Calories</span><b>{calories}</b></div></section><div className="plan-toolbar"><div className="plan-tabs"><button className={tab==="plan"?"selected":""} onClick={()=>setTab("plan")}>Today&apos;s Plan</button><button className={tab==="saved"?"selected":""} onClick={()=>setTab("saved")}>Saved <span>{saved.length}</span></button></div><span className="plan-limit">{tab==="plan"?`${plan.length}/5 TODAY`:"SAVED WORKOUTS"}</span></div>{rows.length===0?<section className="empty-plan"><span className="eyebrow">NOTHING HERE YET</span><h2>{tab==="plan"?"Ready when you are":"No saved workouts"}</h2><p>{tab==="plan"?"Browse the library and add a lift to get today moving.":"Save workouts from the library to find them here."}</p><Link className="primary-button" href="/">Go to workouts</Link></section>:<div className="plan-list">{rows.map(w=>{const done="isDone" in w?Boolean((w as PlannedWorkout).isDone):false;return <article className={`plan-row ${done?"done":""}`} key={w.id}><img src={w.image||"https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=300&q=80"} alt=""/><div className="plan-row-info"><h3>{w.name}</h3><p>{w.equipment||"Strength training"}</p><div className="quick-meta"><span><Clock3/> {w.duration??0} min</span><span><Flame/> {w.calories??0} kcal</span></div></div><div className="plan-row-actions"><Link className="secondary-button" href={`/workouts/${w.id}`}>View details</Link>{tab==="plan"&&<button className="primary-button" disabled={done} onClick={()=>markAsDone(w.id)}><Check size={15}/>{done?"Done":"Mark as done"}</button>}<button className="icon-button" aria-label="Remove workout" onClick={()=>tab==="plan"?removeFromPlan(w.id):removeFromSaved(w.id)}><Trash2 size={16}/></button></div></article>})}</div>}</main>
}


footer

import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[#26282d] bg-[#0c0d0f]">
      <div className="container flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" aria-label="FitLog home" className="flex items-center gap-2">
          <Image src="/images/logo.png" alt="" width={28} height={28} className="h-7 w-7 object-contain" />
          <span className="font-display text-xl font-bold tracking-wide text-white">
            FIT<span className="text-[#ccff00]">LOG</span>
          </span>
        </Link>
        <p className="text-xs leading-relaxed text-gray-500 sm:text-right">
          © 2026 FitLog — Workout Library. Train hard, log honest.
        </p>
      </div>
    </footer>
  );
}
