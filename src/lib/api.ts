import type { Workout } from "@/types/workout";

type WorkoutPayload = Record<string, unknown>;

function asStringArray(value: unknown): string[] | undefined {
  if (Array.isArray(value)) return value.filter((item): item is string => typeof item === "string");
  if (typeof value === "string") return [value];
  return undefined;
}

export function normalizeWorkout(value: unknown): Workout | null {
  if (!value || typeof value !== "object") return null;
  const raw = value as WorkoutPayload;
  const id = raw.id;
  const name = raw.name;
  if ((typeof id !== "string" && typeof id !== "number") || typeof name !== "string") return null;

  const calories = raw.calories ?? raw.caloriesBurned ?? raw.calorieBurned ?? raw.kcal;
  const category = asStringArray(raw.category ?? raw.muscleGroups);
  const instructions = asStringArray(raw.instructions);

  return {
    ...raw,
    id,
    name,
    image: typeof raw.image === "string" ? raw.image : undefined,
    category,
    equipment: typeof raw.equipment === "string" ? raw.equipment : undefined,
    duration: Number(raw.duration) || undefined,
    calories: Number(calories) || 0,
    rating: Number(raw.rating) || undefined,
    difficulty: typeof raw.difficulty === "string" ? raw.difficulty : undefined,
    sets: Number(raw.sets) || undefined,
    reps: typeof raw.reps === "string" ? raw.reps : typeof raw.reps === "number" ? String(raw.reps) : undefined,
    instructions,
    description: typeof raw.description === "string" ? raw.description : undefined,
  };
}

export function extractWorkouts(payload: unknown): Workout[] {
  if (Array.isArray(payload)) return payload.map(normalizeWorkout).filter((item): item is Workout => item !== null);
  if (!payload || typeof payload !== "object") return [];
  const data = payload as WorkoutPayload;
  const rows = data.data ?? data.workouts ?? data.value;
  return Array.isArray(rows) ? rows.map(normalizeWorkout).filter((item): item is Workout => item !== null) : [];
}

export function extractWorkout(payload: unknown): Workout | null {
  if (!payload || typeof payload !== "object") return normalizeWorkout(payload);
  const data = payload as WorkoutPayload;
  return normalizeWorkout(data.data ?? data.workout ?? data.value ?? payload);
}
