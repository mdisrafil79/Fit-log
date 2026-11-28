"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, Clock3, Flame, Star } from "lucide-react";
import type { Workout } from "@/types/workout";
import { extractWorkouts } from "@/lib/api";

const API = "https://api.abcz.workers.dev/api/fitlog";
const FALLBACK = "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=85";
type SortBy = "duration" | "calories" | "rating";

export default function Home() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sortBy, setSortBy] = useState<SortBy>("duration");

  const sortedWorkouts = [...workouts].sort((a, b) => {
    if (sortBy === "duration") return (a.duration ?? 0) - (b.duration ?? 0);
    if (sortBy === "calories") return (b.calories ?? 0) - (a.calories ?? 0);
    return (b.rating ?? 0) - (a.rating ?? 0);
  });

  useEffect(() => {
    let alive = true;
    fetch(API).then(async (res) => {
      if (!res.ok) throw new Error("Could not load workouts");
      return res.json();
    }).then((data) => {
      const list = extractWorkouts(data);
      if (alive) setWorkouts(list);
    }).catch(() => alive && setError("Workout list could not be loaded. Please try again."))
      .finally(() => alive && setLoading(false));
    return () => { alive = false; };
  }, []);

  return <main className="site-shell">
    <section className="hero-panel">
      <div className="hero-copy"><span className="eyebrow">WORKOUT LIBRARY</span><h1>TRAIN WITH INTENT.<br/>LOG EVERY SET.</h1><p>FitLog is a dark, no-nonsense gym companion: pick a lift, lock it into today&apos;s plan, and watch the week&apos;s work add up.</p><a className="primary-button" href="#library">BROWSE WORKOUTS <ArrowUpRight size={16}/></a></div>
      <div className="hero-art"><Image src="/images/banner.png" alt="Strength training" fill priority sizes="(max-width: 700px) 90vw, 40vw"/></div>
      <span className="hero-index">01 / TRAIN</span>
    </section>
    <section id="library" className="library-section"><div className="section-heading"><div><span className="eyebrow">PICK YOUR NEXT LIFT</span><h2>THE LIBRARY</h2><p>{workouts.length ? `${workouts.length} lifts covering every major muscle group..` : "A focused collection for every major muscle group."}</p></div><div className="library-heading-actions"><label className="sort-control"><span>Sort By</span><span className="sort-select-wrap"><select value={sortBy} onChange={(event) => setSortBy(event.target.value as SortBy)}><option value="duration">Duration</option><option value="calories">Calories</option><option value="rating">Rating</option></select><ChevronDown size={14} aria-hidden="true"/></span></label><span className="library-count">{String(workouts.length).padStart(2,"0")} EXERCISES</span></div></div>
      {loading ? <div className="loading-state">Loading workout library<span>...</span></div> : error ? <div className="loading-state">{error}</div> : <div className="workout-grid">{sortedWorkouts.map((w) => <Link className="workout-card" href={`/workouts/${w.id}`} key={w.id}>
        <div className="card-image"><Image src={w.image || FALLBACK} alt={w.name} fill sizes="(max-width: 560px) 100vw, (max-width: 850px) 50vw, 33vw" unoptimized loading="lazy"/><span className="card-arrow"><ArrowUpRight size={18}/></span></div>
        <div className="card-content"><div className="tag-row">{(w.category || []).slice(0,2).map((c)=><span className="tag" key={c}>{c}</span>)}</div><h3>{w.name}</h3><p>{w.description || w.equipment || "Strength training"}</p><div className="card-meta"><span><Clock3 size={13}/>{w.duration ?? 0} min</span><span aria-label={`Calories: ${w.calories ?? 0} kcal`}><Flame size={13}/>{w.calories ?? 0} kcal</span><span><Star size={13}/>{w.rating ?? "—"}</span></div></div>
      </Link>)}</div>}
      {!loading && !error && workouts.length === 0 && <div className="loading-state">No workouts found.</div>}
    </section>
  </main>;
}
