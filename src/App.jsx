import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './compoonents/Navbar'
import { useSelector, useDispatch } from 'react-redux'
import { decrement,increment,incrementByAmount,multiply, reset } from './counter/counterSlice'



function App() {
   const count = useSelector((state) => state.counter.value)
   const dispatch = useDispatch()

  return (
    <>
    <Navbar/>
      <div>
        <button onClick={()=> dispatch(decrement())}>-</button>
        Currently Count is {count}
        <button onClick={() => dispatch(increment())}>+</button>
      </div>
      <button onClick={()=> dispatch(incrementByAmount(8))}>Add Amount of 8</button>
      <button onClick={()=> dispatch(multiply())}>Multiply</button>
     <div>
      <button onClick={()=> dispatch(reset())}>Reset</button>
     </div>
    </>
  )
}

export default App
