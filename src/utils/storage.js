export const getData = () => {
  return JSON.parse(localStorage.getItem("earthsama")) || {
    points: 0,
    plant: 0,
    water: 0,
    update: 0
  };
};

export const saveData = (data) => {
  localStorage.setItem("earthsama", JSON.stringify(data));
};