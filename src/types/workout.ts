export interface Workout {
  id: string | number;
  name: string;
  image?: string;
  category?: string[];
  equipment?: string;
  duration?: number;
  calories?: number;
  rating?: number;
  difficulty?: string;
  sets?: number;
  reps?: string;
  instructions?: string[];
  description?: string;
}

export interface PlannedWorkout extends Workout {
  isDone: boolean;
}