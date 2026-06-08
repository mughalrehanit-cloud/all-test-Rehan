import { useState } from "react";

function VoteCheck() {
  const [age, setAge] = useState("");

  return (
    <div>
      <input 
        type="number" 
        placeholder="Enter your age" 
        value={age} 
        onChange={e => setAge(e.target.value)} 
      />
      <p>{age >= 18 ? "Eligible to Vote" : "Not Eligible to Vote"}</p>
    </div>
  );
}

export default VoteCheck;
