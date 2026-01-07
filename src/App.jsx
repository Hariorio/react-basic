import { useState } from 'react'
import './App.css'

function IniComponentSquare({value, aksiClick}) {
  return <button className="isinyasquarecss" onClick={aksiClick}>{value}</button>

}


export default function InirendernyaAppsBoard() {
  const [comoponentsquares, setComponentsSquares] = useState(Array(9).fill('')); 

  function handleClick(i) {
    const nextSquares = comoponentsquares.slice();
    nextSquares[i] = 'X';
    setComponentsSquares(nextSquares);
  }

  return (
    <div className='dibungkuskotak'>
      <IniComponentSquare value={comoponentsquares[0]} aksiClick={() => handleClick(0)}/>
      <IniComponentSquare value={comoponentsquares[1]} aksiClick={() => handleClick(1)} />
      <IniComponentSquare value={comoponentsquares[2]} aksiClick={() => handleClick(2)} />
      <IniComponentSquare value={comoponentsquares[3]} aksiClick={() => handleClick(3)} />
      <IniComponentSquare value={comoponentsquares[4]} aksiClick={() => handleClick(4)}/>
      <IniComponentSquare value={comoponentsquares[5]} aksiClick={() => handleClick(5)}/>
      <IniComponentSquare value={comoponentsquares[6]} aksiClick={() => handleClick(6)} />
      <IniComponentSquare value={comoponentsquares[7]} aksiClick={() => handleClick(7)} />
      <IniComponentSquare value={comoponentsquares[8]} aksiClick={() => handleClick(8)} />
    </div>
  )
}

