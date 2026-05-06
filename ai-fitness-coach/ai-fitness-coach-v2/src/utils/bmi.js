export function calcBMI(weight, height) {
  const h = height / 100;
  return (weight / (h * h)).toFixed(1);
}

export function getBMICategory(bmi) {
  if (bmi < 18.5) return { cat: "Underweight", color: "#60a5fa" };
  if (bmi < 25)   return { cat: "Normal",      color: "#34d399" };
  if (bmi < 30)   return { cat: "Overweight",  color: "#fbbf24" };
  return             { cat: "Obese",        color: "#f87171" };
}
