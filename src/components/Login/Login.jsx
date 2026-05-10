import { use, useState } from "react";
import { Link } from "react-router";
import { AuthContext } from "../../Contexts/AuthContexts";

const Login = () => {
  const { createUser, signInUser } = use(AuthContext);
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);
  //   console.log(userInfo);
  const handleLogin = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    setError("");
    setUser(null);
    signInUser(email, password)
      .then((result) => {
        setUser(result.user);
        console.log(result.user);
      })
      .catch((e) => setError(e.message));
  };

  return (
    <div className="card bg-base-100 w-full mx-auto mt-8 max-w-sm shrink-0 shadow-2xl">
      <h1 className="text-3xl font-bold">Login now!</h1>
      <div className="card-body">
        <form onSubmit={handleLogin}>
          <fieldset className="fieldset">
            {/* Email field */}
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input"
              placeholder="Email"
            />
            {/* Password field */}
            <label className="label">Password</label>
            <input
              type="password"
              name="password"
              className="input"
              placeholder="Password"
            />
            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button className="btn btn-neutral mt-4">Login</button>
          </fieldset>
        </form>

        {user ? (
          <p className="text-green-500">Sucessfully signed in</p>
        ) : (
          <p className="text-red-600">{error}</p>
        )}

        <p>
          Dont Have an account? Please{" "}
          <Link className="text-blue-500 hover:text-blue-800" to={"/register"}>
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
