import { useState } from 'react';
import './Lottery.css';
import { genTicket, sum } from '../helper';

export default function Lottery() {
  const [ticket, setTicket] = useState(genTicket(3));
  const isWinning = sum(ticket) === 15;
  const newTicket = () => {
    setTicket(genTicket(3));
  };
  return (
    <div>
      <h1>Lottery Game</h1>
      <div className="ticket">
        <span>{ticket[0]}</span>
        <span>{ticket[1]}</span>
        <span>{ticket[2]}</span>
      </div>
      <br></br>
      <button onClick={newTicket}>Buy New Ticket</button>
      <h2>{isWinning && 'Congraulations, You won'}</h2>
    </div>
  );
}
