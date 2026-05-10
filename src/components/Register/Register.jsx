import { Link } from "react-router";
import "firebase/auth";
import { AuthContext } from "../../Contexts/AuthContexts";
import { use } from "react";
// import { auth } from "../../firebase.init";
// import { createUserWithEmailAndPassword } from "firebase/auth";

const Register = () => {
  const { createUser } = use(AuthContext);
  //   console.log(userInfo);
  const handleRegisterSubmission = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    createUser(email, password)
      .then((result) => console.log(result.user))
      .catch((e) => console.log(e));
  };
  //   const handleRegisterSubmission = (e) => {
  //     e.preventDefault();
  //     const name = e.target.name.value;
  //     const email = e.target.email.value;
  //     const password = e.target.password.value;
  //     createUserWithEmailAndPassword(auth, email, password)
  //       .then((result) => {
  //         console.log(result.user);
  //       })
  //       .catch((e) => console.log(e));
  //   };
  return (
    <div className="card bg-base-100 w-full mx-auto mt-8 max-w-sm shrink-0 shadow-2xl">
      <h1 className="text-3xl font-bold">Register now!</h1>
      <div className="card-body">
        <form onSubmit={handleRegisterSubmission}>
          <fieldset className="fieldset">
            {/* Email field */}
            <label className="label">Name</label>
            <input
              type="text"
              name="name"
              className="input"
              placeholder="Name"
            />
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
            <button className="btn btn-neutral mt-4">Register</button>
          </fieldset>
        </form>
        <p>
          Already Have an account?{" "}
          <Link className="text-blue-500 hover:text-blue-800" to={"/login"}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
