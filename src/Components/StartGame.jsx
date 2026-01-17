import React from 'react'
import styled from 'styled-components'
const StartGame = ({toggle}) => {
    const Container = styled.div`
       display :flex ;
         justify-content: center;
         align-items: center;
         width: 100vw;
         height: 100vh;
         background-color: #e2a3a3;
         gap: 40px;
         .content h1{
            font-size: 50px;
            font-weight: 700;
         }
    `
  return (
    <div>
      <Container>
        <div className="image">
            <img src="/public/dices 1.png" alt="" />
        </div>
        <div className="content">
            <h1><b>Dice Game</b></h1>
            <button onClick={toggle}>Play Now</button>
        </div>
      </Container>
    </div>
  )
}

export default StartGame
