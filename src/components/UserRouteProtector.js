import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const UserRouteProtector = ({ CompName }) => {
  const navigate = useNavigate();
  const udata = useSelector((state) => state.auth.user); // ⬅️ REDUX

  useEffect(() => {
    if (!udata) {
      navigate("/login");
    }
  }, [udata, navigate]); // listen for logout also

  const Component = CompName;

  return udata ? <Component /> : null; // prevent flash
};

export default UserRouteProtector;
