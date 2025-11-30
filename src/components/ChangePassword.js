import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useSelector, useDispatch } from "react-redux";
import { setLogout } from "../store/authSlice";

function ChangePassword() {
  const [cpass, setcpass] = useState("");
  const [newpass, setnewpass] = useState("");
  const [cnewpass, setcnewpass] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user, isLoggedIn } = useSelector((state) => state.auth);

  // Redirect if not logged in
  useEffect(() => {
    if (!isLoggedIn) {
      toast.info("Please login to access this page");
      navigate("/login");
    }
  }, [isLoggedIn, navigate]);

  async function handlesubmit(e) {
    e.preventDefault();

    if (newpass !== cnewpass) {
      toast.info("New password and confirm password do not match");
      return;
    }

    if (newpass === cpass) {
      toast.info("New password cannot be same as old password");
      return;
    }

    const apidata = {
      uname: user.username,   // 🔥 Redux user
      cpass,
      newpass,
    };

    try {
      const apiresp = await axios.put(
        `${process.env.REACT_APP_APIURL}/api/changepassword`,
        apidata,
        { withCredentials: true }
      );

      if (apiresp.data.success === 1) {
        toast.success("Password changed successfully");

        dispatch(setLogout()); // 🔥 Redux logout after password change

        toast.info("Please login again with your new password");
        navigate("/login");
      } 
      else if (apiresp.data.success === 0) {
        toast.info("Incorrect current password");
      } 
      else {
        toast.error("Some error occurred, try again");
      }
    } catch (e) {
      toast.error("Error occurred: " + e.message);
    }
  }

  return (
    <>
      <div className="breadcrumbs">
        <div className="container">
          <ol className="breadcrumb breadcrumb1 animated wow slideInLeft">
            <li>
              <Link to="/">
                <span className="glyphicon glyphicon-home"></span>Home
              </Link>
            </li>
            <li className="active">Change Password</li>
          </ol>
        </div>
      </div>

      <div className="login">
        <div className="container">
          <h2>Change Password</h2>

          <div
            className="login-form-grids animated wow slideInUp"
            data-wow-delay=".5s"
          >
            <form onSubmit={handlesubmit}>
              <input
                type="password"
                placeholder="Current Password"
                required
                onChange={(e) => setcpass(e.target.value)}
              />

              <input
                type="password"
                placeholder="New Password"
                required
                onChange={(e) => setnewpass(e.target.value)}
              />

              <input
                type="password"
                placeholder="Confirm New Password"
                required
                onChange={(e) => setcnewpass(e.target.value)}
              />

              <input type="submit" value="Change Password" />
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default ChangePassword;
