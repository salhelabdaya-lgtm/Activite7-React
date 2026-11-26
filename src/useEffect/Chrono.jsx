import React, { useEffect, useState } from 'react'

export default function Chrono() {
  const [second,setSecond] = useState(0)
  useEffect(()=>{
    //traitmment de useEffect
    const interval = setInterval(() => {
      setSecond(s => s + 1)
      
    }, 1000);
    return ()=>{
      clearInterval(interval)
    }
  },[])
  return (
    <div>
      second : {second}
    </div>
  )
}
