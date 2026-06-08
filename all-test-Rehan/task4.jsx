
import { useState } from "react";

function Marks() {
  const [marks, setMarks] = useState("");

  return (
    <>
      <h2>Enter Your Mark</h2>

      <input
        type="number"
        placeholder="Enter marks"
        value={marks}
        onChange={(e) => setMarks(e.target.value)}
      />

      <h3>Your Marks: {marks}</h3>
    </>
  );
}

export default Marks;