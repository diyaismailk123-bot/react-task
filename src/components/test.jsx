import React from 'react'
import { useState } from 'react'
import './text.css'

function Test() {
      let[color,newcolor]=useState(true)
      function abc(){
        newcolor(!color)
      }
  return (
   
  
    
    <div id='div'style={{background:color ? "black" : "white"}} >
    <button id="color" onClick={()=>abc()} >click me</button>
    
    </div>
  )
}

export default Test

