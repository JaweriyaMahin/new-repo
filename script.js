let steps = 0;

function addStep() {
  steps++;

  let distance = (steps * 0.0008).toFixed(2); // km
  let calories = (steps * 0.04).toFixed(2);

  document.getElementById("steps").innerText = "Steps: " + steps;
  document.getElementById("distance").innerText = "Distance: " + distance + " km";
  document.getElementById("calories").innerText = "Calories: " + calories;
}

function reset() {
  steps = 0;

  document.getElementById("steps").innerText = "Steps: 0";
  document.getElementById("distance").innerText = "Distance: 0 km";
  document.getElementById("calories").innerText = "Calories: 0";
}