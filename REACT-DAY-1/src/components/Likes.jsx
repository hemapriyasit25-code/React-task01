import React from 'react'
import { useState } from 'react'


function Likes() {
  const [count, setCount] = useState(0)

  return (
    <>
      <img src="./src/assets/react-img.jpg" alt="nature" style={{ width: "800px", borderRadius: "10px" }}></img>
      <br></br>
      <button id="count">{count}</button>
      <br></br>
        <br></br>
        <button onClick={()=>setCount(count+1)} id="like">
        ❤️ Likes
        </button>
        <button  onClick={()=>setCount(count-1)} id="unlike">
          💔 Unlike
        </button>
        
    </>
  )
}

 

export default Likes

