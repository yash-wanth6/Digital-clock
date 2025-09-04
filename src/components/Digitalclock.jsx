import { useEffect, useState } from 'react'
import './Digitalclock.css'


export const Digitalclock = () => {
  const [time,settime]=useState(new Date())

  useEffect(()=>{
    const timer = setInterval(()=>{
        settime(new Date())
    },1000)

    return(()=>clearInterval(timer))
  },[])

  const formatdate =(date)=>{
    const options ={day:"numeric",year:"numeric",month:"long",weekday:"long"}
        return date.toLocaleDateString(undefined,options)
  }
  return (
    <>
    <div className="container">
        <h1>Digital Clock</h1>
        <h2 className='time'>{time.getHours()}:{time.getMinutes()}:{time.getSeconds()} {12<=time.getHours() ? "PM" : "AM"}</h2>
        <h2 className='date'>{formatdate(time)}</h2>
    </div>
    </>
  )
}
