import React, { useState } from 'react'
import StartGame from './Components/StartGame'
import GamePlay from './Components/GamePlay'

const App = () => {
    const [gameBegins,setgameBegins]= useState(true)
    const toggle = ()=>{
      setgameBegins(prev=>!prev)
    }
  return (
    <div>
      {gameBegins ? <GamePlay/> :<StartGame toggle={toggle}/> }
    </div>
  )
}

export default App
