import { getData, saveData } from "./storage";

export const addPoints = (type) => {
  const data = getData();

  if (type === "plant") {
    data.points += 1;
    data.plant += 1;
  }
  if (type === "water") {
    data.points += 1;
    data.water += 1;
  }
  if (type === "update") {
    data.points += 2;
    data.update += 1;
  }

  saveData(data);
  return data.points;
};