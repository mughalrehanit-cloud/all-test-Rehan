
function Login({ loggedIn, isAdmin }) {
  return (
    <div>
      {loggedIn && isAdmin ? "Welcome Masood" : "Access"}
    </div>
  );
}

export default Login;