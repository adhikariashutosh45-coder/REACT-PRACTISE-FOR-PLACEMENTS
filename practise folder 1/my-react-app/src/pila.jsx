import React from 'react'

const Pila = (props) => {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>Age: {props.age}</p>
      <p>Roll No: {props.rollNo}</p>
      <p>Course: {props.course}</p>
      <p>Role: {props.role}</p>
    </div>
  )
}

export default Pila
