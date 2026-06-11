export type DriverStyle =
  | "Momentum Driver"
  | "Stable Aggressor"
  | "Trail Braker"
  | "Power Addict"
  | "Grip King"
  | "Rotation Hunter"
  | "Rally Specialist"
  | "Technical Driver"
  | "Chaos Driver"
  | "Meta Chaser";

export type Car = {
  id: string;
  make: string;
  year: number;
  name: string;
  type: string;
  pi: number;
  classLetter: string;
  country: string;
  collection: string;
  addOns?: string;
  styles: DriverStyle[];
  roadBias: number;
  dirtBias: number;
};
