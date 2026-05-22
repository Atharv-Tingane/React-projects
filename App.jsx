import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'

function App() {
const [time, settime] = useState(new Date())



useEffect(()=>{
  const id = setInterval(() => {
    settime(new Date())
  }, 1000);
    return ()=>{
   clearInterval(id)
}
},[])




  return (
    <div className="w-full h-screen bg-black pt-10">
      <h1 className="text-white text-5xl text-center mb-10 font-bold">
        Digital Clock
      </h1>
      <div className="max-w-md mx-auto bg-slate-700 rounded-2xl p-6">
        <h1 className='text-2xl font-bold flex justify-center text-orange-600'>
          Current Time 
          <br />
           {time.toLocaleTimeString()}
          
        </h1>

      </div>

    </div>
  )
}

export default App



