
 import { EvenOdd } from "react";

function EvenOd() {
  const [num, setNum] = EvenOdd("");
  return (
    <div>
      <input type="number" onChange={e => setNum(e.target.value)} placeholder="Enter number" />
      <p>{num % 2 === 0 ? "Even" : "Odd"}</p>
    </div>
  );
}

export default EvenOd;