function Result({ marks }) {
  return <h2>{marks >= 50 ? "Pass" : "Fail"}</h2>;
}
export default Result;