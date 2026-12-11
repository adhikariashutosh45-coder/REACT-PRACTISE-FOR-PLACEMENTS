
import React from "react";
import { useState } from "react";
import Pila from "./pila";

const App = () => {
  const [student, setStudent] = useState(false);

  const students = [
    { id: 1, name: "Ashutosh", age: 20, rollNo: 101, course: "B.Tech", role: "Frontend Developer" },
    { id: 2, name: "Rahul", age: 21, rollNo: 102, course: "B.Tech", role: "Backend Developer" },
    { id: 3, name: "Priya", age: 19, rollNo: 103, course: "BCA", role: "UI Designer" },
    { id: 4, name: "Ankit", age: 20, rollNo: 104, course: "B.Tech", role: "Full Stack Developer" },
    { id: 5, name: "Sneha", age: 22, rollNo: 105, course: "MCA", role: "Data Analyst" }
  ];

  const pilamane = () => {
  return (
    students.map((elem) => {
      return (
        <div key={elem.id}>
          <Pila name={elem.name} age={elem.age} />
        </div>
      );
    })
  );
};

  return (
    <div>
      <button onClick={() => setStudent(!student)}>
        Click Me
      </button>

      {student && pilamane()}
    </div>
  );
};

export default App;
