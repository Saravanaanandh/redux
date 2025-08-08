import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { increment,decrement,reset,incrementByAmount } from './counterSlice'
const Counter = () => {

    const count = useSelector(state => state.counter.count)
    const dispatch = useDispatch()

    const [increAmount, setIncreAmount] = useState(0)

    const resetAll = ()=>{
        setIncreAmount(0)
        dispatch(reset())
    }
    const addValue = Number(increAmount) || 0
  return (
    <div>
        <p>{count}</p>
        <button onClick={()=>dispatch(increment())}>+</button>
        <button onClick={()=>dispatch(decrement())}>-</button>

        <input 
            type="text" 
            value={increAmount}
            onChange={(e)=>setIncreAmount(e.target.value)}
        />

        <button onClick={()=>dispatch(incrementByAmount(addValue))}>Add value</button>
        <button onClick={()=>resetAll()}>reset</button>
    </div>
  )
}

export default Counter