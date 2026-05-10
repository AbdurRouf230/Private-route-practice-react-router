import { use } from "react";
import { AuthContext } from "../../Contexts/AuthContexts";
import { Navigate, useLocation } from "react-router";

const PrivateRoute = ({ children }) => {
  const { user } = use(AuthContext);
  const location = useLocation();
  if (user) {
    return children;
  }
  return <Navigate state={location.state} to={"/login"}></Navigate>;
};

export default PrivateRoute;
