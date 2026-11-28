"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { Workout, PlannedWorkout } from "@/types/workout";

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

const FitLogContext = createContext<FitLogContextType | undefined>(
  undefined
);

const STORAGE_KEY = "fitlog-data";

export function FitLogProvider({ children }: { children: ReactNode }) {
  const [plan, setPlan] = useState<PlannedWorkout[]>([]);
  const [saved, setSaved] = useState<Workout[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Load data from localStorage
  useEffect(() => {
    try {
      const storedData = localStorage.getItem(STORAGE_KEY);

      if (storedData) {
        const parsedData = JSON.parse(storedData);

        setPlan(Array.isArray(parsedData.plan) ? parsedData.plan : []);
        setSaved(Array.isArray(parsedData.saved) ? parsedData.saved : []);
      }
    } catch (error) {
      console.error("Failed to load FitLog data:", error);
    } finally {
      setHydrated(true);
    }
  }, []);

  // Save data to localStorage
  useEffect(() => {
    if (!hydrated) return;

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ plan, saved })
      );
    } catch (error) {
      console.error("Failed to save FitLog data:", error);
    }
  }, [plan, saved, hydrated]);

  // Add workout to today's plan
  const addToPlan = (workout: Workout): boolean => {
    if (plan.length >= 5) return false;

    if (plan.some((item) => item.id === workout.id)) return false;

    setPlan((prev) => [...prev, { ...workout, isDone: false }]);

    return true;
  };

  // Remove workout from today's plan
  const removeFromPlan = (id: Workout["id"]) => {
    setPlan((prev) => prev.filter((item) => item.id !== id));
  };

  // Mark workout as completed
  const markAsDone = (id: Workout["id"]) => {
    setPlan((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isDone: true } : item
      )
    );
  };

  // Add workout to saved list
  const saveWorkout = (workout: Workout): boolean => {
    if (saved.some((item) => item.id === workout.id)) return false;

    setSaved((prev) => [...prev, workout]);

    return true;
  };

  // Remove workout from saved list
  const removeFromSaved = (id: Workout["id"]) => {
    setSaved((prev) => prev.filter((item) => item.id !== id));
  };

  // Check whether workout is already in plan
  const isInPlan = (id: Workout["id"]) => {
    return plan.some((item) => item.id === id);
  };

  // Check whether workout is already saved
  const isSaved = (id: Workout["id"]) => {
    return saved.some((item) => item.id === id);
  };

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
    throw new Error(
      "useFitLogContext must be used inside FitLogProvider"
    );
  }

  return context;
}