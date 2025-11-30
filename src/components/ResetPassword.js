import axios from "axios";
import { useState } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

function ResetPassword() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get("code"); // backend will send ?code=<token> in email link

  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    if (newPass !== confirmPass) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      const resp = await axios.post(`${process.env.REACT_APP_APIURL}/api/resetpassword`, {
        token,
        newpass: newPass,
      });

      if (resp.data.success === 1) {
        toast.success("Password reset successfully. Please login.");
        navigate("/login");
      } else if (resp.data.success === 2) {
        toast.error("Reset link expired. Please request again.");
        navigate("/forgotpassword");
      } else {
        toast.error("Invalid reset link.");
      }
    } catch (err) {
      toast.error("Error: " + err.message);
    }
  }

  return (
    <>
      <div className="breadcrumbs">
        <div className="container">
          <ol className="breadcrumb breadcrumb1 animated wow slideInLeft" data-wow-delay=".5s">
            <li>
              <Link to="/">
                <span className="glyphicon glyphicon-home" aria-hidden="true"></span>Home
              </Link>
            </li>
            <li className="active">Reset Password</li>
          </ol>
        </div>
      </div>

      <div className="login">
        <div className="container">
          <h2>Reset Password</h2>
          <div className="login-form-grids animated wow slideInUp" data-wow-delay=".5s">
            <form onSubmit={handleSubmit}>
              <input
                type="password"
                placeholder="New Password"
                required
                onChange={(e) => setNewPass(e.target.value)}
              />
              <input
                type="password"
                placeholder="Confirm New Password"
                required
                onChange={(e) => setConfirmPass(e.target.value)}
              />
              <input type="submit" value="Reset Password" />
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default ResetPassword;
