import axios from "axios";
import { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import ReCAPTCHA from "react-google-recaptcha";
import { useDispatch } from "react-redux";
import { setLogin } from "../store/authSlice";
import "./Login.css";

function Login() {
  const [uname, setuname] = useState("");
  const [pass, setpass] = useState("");
  const [showError, setShowError] = useState(false);
  const navigate = useNavigate();
  const recaptchaRef = useRef();

  const dispatch = useDispatch();

  async function onlogin(e) {
    e.preventDefault();
    setShowError(false);

    const token = recaptchaRef.current.getValue();
    if (!token) {
      toast.error("Please verify reCAPTCHA");
      return;
    }

    const apidata = { uname, pass, captcha: token };

    try {
      const apiresp = await axios.post(
        `${process.env.REACT_APP_APIURL}/api/login`,
        apidata,
        { withCredentials: true }
      );

      if (apiresp.data.success === 1) {
        const userData = apiresp.data.udata;

        dispatch(setLogin(userData));

        toast.success("Welcome back!");

        navigate(userData.usertype === "admin" ? "/adminhome" : "/homepage");
      } 
      else {
        setShowError(true);
        toast.info("Incorrect username or password");
      }
    } catch (e) {
      toast.error("Error Occurred: " + e.message);
    }
  }

  return (
    <div className="apple-login-container">
      <div className="apple-login-card">
        <h2 className="apple-title">Sign in to SuperMarket</h2>

        <form className="apple-form" onSubmit={onlogin}>
          <div className="apple-input-group">
            <input
              type="email"
              className="apple-input"
              placeholder="Email Address"
              required
              value={uname}
              onChange={(e) => setuname(e.target.value)}
            />
          </div>

          <div className="apple-input-group">
            <input
              type="password"
              className="apple-input"
              placeholder="Password"
              required
              value={pass}
              onChange={(e) => setpass(e.target.value)}
            />
          </div>

          <ReCAPTCHA
            sitekey={process.env.REACT_APP_RECAPTCHA_SITE_KEY}
            ref={recaptchaRef}
            className="apple-captcha"
          />

          {showError && (
            <p className="apple-error">Incorrect username or password</p>
          )}

          <button className="apple-btn" type="submit">
            Sign In
          </button>
        </form>

        <div className="apple-links">
          <Link to="/forgotpassword">Forgot password?</Link>
          <Link to="/signup">Don't have an account?</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
