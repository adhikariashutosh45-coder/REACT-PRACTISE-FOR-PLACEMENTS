import React from 'react'
import { useState, useEffect } from 'react'


const App = () => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  useEffect(()=>{
    const response = fetch('https://jsonplaceholder.typicode.com/posts')
    .then((response)=>response.json())
    .then((data)=>setData(data))
  },[])

  if(loading) {
    return(
      data.map((item)=>{
        return(
          <div key={item.id}>
            <h1>{item.title}</h1>
            <p>{item.body}</p>
          </div>
        )
  })
    )
  }
  return (
    <div className="p-4 ">
      <button className="bg-pink-400 rounded-lg text-white p-2" onClick={()=>{
        setLoading(!loading)
      }}>Click me to get Data</button>
    </div>
  )
}

export default App
