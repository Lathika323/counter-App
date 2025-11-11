import React, { useState } from 'react'

function Counter() {
// syntax for state 
const [count, setCount] = useState(0);
    //increment function
    
    
  return (
    <div style={{display:'flex'}}>
        <button className='btn btn-dark btn-outline-success' style={{borderRadius: "35px",border:"50px"}} onClick={() => {setCount(count+1)}}>Increment</button>
      <form>
        <input type='number' value={count}>
        </input>
      </form>
      
      <button className='btn btn-dark btn-outline-success' style={{borderRadius: "35px", color:"green",border:"50px"}} onClick={ () => {setCount(count-1);if(count===0){setCount(0);}}}>Decrement</button>
    </div>
  )
}

export default Counter
