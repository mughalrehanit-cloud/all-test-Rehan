function Access({ role }) {
  return <h2>{role === "admin" || role === "moderator" ? "Access Granted" : "Access Denied"}</h2>;
}
export default Access;