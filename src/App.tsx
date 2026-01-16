import { useState } from "react";
import "./index.css";

type Plan = {
  title: string;
  subject: string;
  duration: string;
  priority: "High" | "Medium" | "Low";
  progress: number;
};

const data: Plan[] = [
  { title: "Math Revision", subject: "Algebra", duration: "2h", priority: "High", progress: 75 },
  { title: "Physics Quiz", subject: "Mechanics", duration: "1.5h", priority: "Medium", progress: 40 },
  { title: "Chemistry Notes", subject: "Organic", duration: "3h", priority: "Low", progress: 90 },
];

export default function App() {
  const [filter, setFilter] = useState("All");

  const list =
    filter === "All" ? data : data.filter((i) => i.priority === filter);

  return (
    <>
      <h2>Study Planner</h2>

      <select onChange={(e) => setFilter(e.target.value)}>
        <option>All</option>
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>
      
      <div className="grid">
        {list.map((p, i) => (
          <div className="card" key={i}>
            <h4>{p.title}</h4>
            <small>{p.subject} • {p.duration}</small>
            <p>Priority: {p.priority}</p>

            <div className="bar">
              <div className="fill" style={{ width: `${p.progress}%` }}></div>
            </div>
            <small>{p.progress}% done</small>
          </div>
        ))}
      </div>
    </>
  );
}
