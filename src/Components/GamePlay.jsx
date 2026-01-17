import React, { useState } from "react";
import styled from "styled-components";

const GamePlay = () => {
  const arr = [1, 2, 3, 4, 5, 6];

  const [selectedNumber, setSelectedNumber] = useState(false);
  const [currentDice, setCurrentDice] = useState(1);
  const [score,setScore] = useState(0)
  

  const rolldice = ()=>{
    const randomNumber = Math.floor(Math.random() * 6) + 1;
    setCurrentDice(randomNumber);
    if(!selectedNumber) return''
    if(selectedNumber == randomNumber){
      setScore(prev => prev + randomNumber )
    }
    else{
      setScore(prev => prev - 2)
    }
    setSelectedNumber(undefined)
  }

  const Box = styled.div`
    height: 40px;
    width: 40px;
    border: 1px solid #000;
    display: grid;
    place-content: center;
    padding: 13px;
    margin-right: 20px;
    display: inline-block;
    background-color: ${(props) => (props.isSelected ? "black" : "white")};
    color: ${(props) => (props.isSelected ? "white" : "black")};
  `;
  const GameBox = styled.div`
    height: 35vh;
    width: 100%;
    padding: 60px;
    display: flex;
    justify-content: space-between;
    .number-select {
      font-size: 22px;
      margin-left: 180px;
      margin-top: 15px;
      font-weight: 800;
    }
    .score h1 {
      font-size: 45px;
      margin-left: 31px;
      margin-bottom: 10px;
    }
    .score {
      width: fit-content;
      height: fit-content;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    .score p {
      font-size: 20px;
      font-weight: 600;
    }
  `;
  const DiceRoll = styled.div`
    height: calc(100vh - 35vh);
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    .image img {
      height: 200px;
      width: 200px;
      cursor: pointer;
    }
    button {
      height: 30px;
      width: 180px;
      font-weight: 700;
    }
    p {
      font-size: large;
      font-weight: 700;
    }
    .reset{
      background-color: white;
      color: black;
    }
    .rules{
      background-color: black;
      color: white;
    }
  `;
  return (
    <div>
      <GameBox>
        <div className="score">
          <h1>{score}</h1>
          <p>Total Score</p>
        </div>
        <div>
          {arr.map((value, index) => (
            <Box
              isSelected={selectedNumber === value}
              key={index}
              onClick={() => setSelectedNumber(value)}
            >
              {value}
            </Box>
          ))}
          <h1 className="number-select">Selected Number</h1>
        </div>
      </GameBox>
      <DiceRoll>
        <div className="image">
          <img onClick={rolldice} src={`dice_${currentDice}.png` } />
        </div>
        <p>Click on Dice to roll</p>
        <button onClick={()=>setScore(0)} className="reset">Reset Score</button>
        <button className="rules">Show Rules</button>
      </DiceRoll>
    </div>
  );
};

export default GamePlay;
