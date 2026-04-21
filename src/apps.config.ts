export interface AppConfig {
  id: string;
  name: string;
  icon: string;
  description: string;
  port: number;
}

export const apps: AppConfig[] = [
  {
    id: 'z2-workout-analytics',
    name: 'Z2 Workout Analytics',
    icon: '💓',
    description: 'Track and analyze your Zone 2 cardio workouts',
    port: 5173,
  },
  {
    id: 'incline-workout-tracker',
    name: 'Incline Workout Tracker',
    icon: '🏃',
    description: 'Log and monitor incline treadmill sessions',
    port: 5174,
  },
  {
    id: 'fitness-dashboard',
    name: 'Fitness Dashboard',
    icon: '📊',
    description: 'Unified view of all your fitness metrics',
    port: 5175,
  },
];
