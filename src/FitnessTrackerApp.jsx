
import { useState } from "react";

const FitnessTrackerApp = () => {
  const [calories, setCalories] = useState(0);
  const [water, setWater] = useState(0);
  const [steps, setSteps] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h1>Fitness Tracker App</h1>
      <h2> Steps: {steps}</h2>
      <button onClick={() => setSteps(steps + 500)}>+500 Steps</button>
      <button onClick={() => setSteps(0)} style={{ marginLeft: "10px" }}>
        Reset
      </button>

     
     
      <h2>Water: {water} glasses</h2>
      <button onClick={() => setWater(water + 1)}>+1 Glass</button>
      <button onClick={() => setWater(0)} style={{ marginLeft: "10px" }}>
        Reset
      </button>

   
   
      <h2> Calories: {calories}</h2>
      <button onClick={() => setCalories(calories + 100)}>+100 Calories</button>
      <button onClick={() => setCalories(0)} style={{ marginLeft: "10px" }}>
        Reset
      </button>
    </div>
  );
};

export default FitnessTrackerApp;
