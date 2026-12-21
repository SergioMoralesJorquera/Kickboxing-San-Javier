export type ClassItem = {
  title: string;
  schedule?: string;
  hour?: string;
  level?: string;
};

export type TrainingPlan = {
  name: string;
  price?: string;
  period?: string;
  featured?: boolean;
  features?: string[];
};

// The club's timetable and rates are available even before publication in Sanity.
export const weeklyClasses: ClassItem[] = [
  { schedule: "Lunes", hour: "08:30", title: "Boxeo" },
  { schedule: "Lunes", hour: "19:30", title: "Kickboxing" },
  { schedule: "Lunes", hour: "21:00", title: "Boxeo" },
  { schedule: "Martes", hour: "08:30", title: "Kickboxing" },
  { schedule: "Martes", hour: "17:30", title: "MMA" },
  { schedule: "Martes", hour: "20:00", title: "Boxeo" },
  { schedule: "Miércoles", hour: "08:30", title: "Boxeo" },
  { schedule: "Miércoles", hour: "19:30", title: "Kickboxing" },
  { schedule: "Miércoles", hour: "21:00", title: "Boxeo" },
  { schedule: "Jueves", hour: "08:30", title: "Kickboxing" },
  { schedule: "Jueves", hour: "18:30", title: "Kickboxing niños" },
  { schedule: "Jueves", hour: "20:00", title: "Boxeo" },
  { schedule: "Viernes", hour: "19:00", title: "MMA" },
  { schedule: "Viernes", hour: "21:00", title: "Sparring" },
  { schedule: "Sábado", hour: "09:00", title: "MMA" },
];

export const individualClass: TrainingPlan = { name: "Clase individual", price: "$5.000" };

export function individualClassPrice(plans: TrainingPlan[]) {
  return plans.find((plan) => plan.name.trim().toLowerCase() === "clase individual")?.price?.trim();
}

export const clubPlans: TrainingPlan[] = [
  individualClass,
  { name: "1 clase semanal", price: "$20.000", period: "mes" },
  { name: "2 clases semanales", price: "$30.000", period: "mes" },
  { name: "3 clases semanales", price: "$35.000", period: "mes" },
  { name: "1 clase al día", price: "$40.000", period: "mes" },
];

export const clubAddress = "Arturo Pratt 2838, San Javier";
