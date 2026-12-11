import react from 'react';
const Name=()=>{
  return(
    <div className='flex items-center justify-center h-screen'>
      <div className='bg-red-100 rounded-lg h-96 w-300 flex flex-col items-center justify-center '>
         <img src="https://i.pinimg.com/1200x/f2/fa/a4/f2faa44cc72d5d11d59f031962f3c7bc.jpg" alt="Ashutosh Adhikari" className="rounded-full border-4 border-gray-500 w-32 h-32 object-cover"></img>
        <h1 className="text-3xl font-italic underline text-blue-500 bg-crimson-500">Ashutosh Adhikari</h1>
       
        <p>lorem ipsum dolor sit amet</p>
        <p>Role: Software Engineer</p>
        
      </div>
    </div>
  ) 
}


const Home=()=>{
  return(
    <div>
    <div className='text-3xl font-bold underline text-blue-500 bg-yellow-500 rounded-lg h-20 w-screen flex items-center justify-center '>
      <p>Welcome to my React App</p>
    </div>
    </div>
  )
}

const App=()=>{
  return(
    <div>

      <Home/>
      <Name/>

    </div>
  )
}

export default App;
