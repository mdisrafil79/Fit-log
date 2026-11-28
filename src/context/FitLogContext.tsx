"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import type { Workout, PlannedWorkout } from "@/types/workout";
import { normalizeWorkout } from "@/lib/api";

interface FitLogContextType {
  plan: PlannedWorkout[];
  saved: Workout[];
  addToPlan: (workout: Workout) => boolean;
  removeFromPlan: (id: Workout["id"]) => void;
  markAsDone: (id: Workout["id"]) => void;
  saveWorkout: (workout: Workout) => boolean;
  removeFromSaved: (id: Workout["id"]) => void;
  isInPlan: (id: Workout["id"]) => boolean;
  isSaved: (id: Workout["id"]) => boolean;
}

interface FitLogData {
  plan: PlannedWorkout[];
  saved: Workout[];
}

const FitLogContext = createContext<FitLogContextType | undefined>(undefined);
const STORAGE_KEY = "fitlog-data";
const listeners = new Set<() => void>();

function subscribe(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  window.addEventListener("storage", onStoreChange);

  return () => {
    listeners.delete(onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function getSnapshot() {
  return localStorage.getItem(STORAGE_KEY);
}

function getServerSnapshot() {
  return null;
}

function parseData(snapshot: string | null): FitLogData {
  if (!snapshot) return { plan: [], saved: [] };

  try {
    const parsed: unknown = JSON.parse(snapshot);
    if (!parsed || typeof parsed !== "object") return { plan: [], saved: [] };

    const data = parsed as { plan?: unknown; saved?: unknown };
    const plan = Array.isArray(data.plan)
      ? data.plan
          .map((item): PlannedWorkout | null => {
            const workout = normalizeWorkout(item);
            if (!workout) return null;
            const isDone =
              typeof item === "object" && item !== null && "isDone" in item
                ? Boolean(item.isDone)
                : false;
            return { ...workout, isDone };
          })
          .filter((item): item is PlannedWorkout => item !== null)
      : [];
    const saved = Array.isArray(data.saved)
      ? data.saved
          .map(normalizeWorkout)
          .filter((item): item is Workout => item !== null)
      : [];

    return { plan, saved };
  } catch (error) {
    console.error("Failed to load FitLog data:", error);
    return { plan: [], saved: [] };
  }
}

function saveData(data: FitLogData) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    listeners.forEach((listener) => listener());
  } catch (error) {
    console.error("Failed to save FitLog data:", error);
  }
}

export function FitLogProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
  const { plan, saved } = parseData(snapshot);

  const addToPlan = (workout: Workout): boolean => {
    if (plan.length >= 5 || plan.some((item) => item.id === workout.id)) {
      return false;
    }

    saveData({ plan: [...plan, { ...workout, isDone: false }], saved });
    return true;
  };

  const removeFromPlan = (id: Workout["id"]) => {
    saveData({ plan: plan.filter((item) => item.id !== id), saved });
  };

  const markAsDone = (id: Workout["id"]) => {
    saveData({
      plan: plan.map((item) =>
        item.id === id ? { ...item, isDone: true } : item
      ),
      saved,
    });
  };

  const saveWorkout = (workout: Workout): boolean => {
    if (saved.some((item) => item.id === workout.id)) return false;

    saveData({ plan, saved: [...saved, workout] });
    return true;
  };

  const removeFromSaved = (id: Workout["id"]) => {
    saveData({ plan, saved: saved.filter((item) => item.id !== id) });
  };

  const isInPlan = (id: Workout["id"]) =>
    plan.some((item) => item.id === id);
  const isSaved = (id: Workout["id"]) =>
    saved.some((item) => item.id === id);

  return (
    <FitLogContext.Provider
      value={{
        plan,
        saved,
        addToPlan,
        removeFromPlan,
        markAsDone,
        saveWorkout,
        removeFromSaved,
        isInPlan,
        isSaved,
      }}
    >
      {children}
    </FitLogContext.Provider>
  );
}

export function useFitLogContext() {
  const context = useContext(FitLogContext);

  if (!context) {
    throw new Error("useFitLogContext must be used inside FitLogProvider");
  }

  return context;
}
