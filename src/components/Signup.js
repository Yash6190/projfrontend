import axios from "axios";
import { useState, useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./Signup.css"

function Signup() {
  const [pname, setpname] = useState("");
  const [phone, setphone] = useState("");
  const [uname, setuname] = useState("");
  const [pass, setpass] = useState("");
  const [cpass, setcpass] = useState("");
  const [terms, setterms] = useState(false);
  const recaptchaRef = useRef();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handlesubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const token = recaptchaRef.current.getValue();
    if (!token) {
      toast.error("Please complete the captcha");
      setLoading(false);
      return;
    }

    if (!terms) {
      toast.info("Please accept terms and conditions");
      setLoading(false);
      return;
    }

    if (pass !== cpass) {
      toast.warn("Password and confirm password doesn't match");
      setLoading(false);
      return;
    }

    try {
      const signupdata = { pname, phone, uname, pass, captcha: token };
      const apiresp = await axios.post(`${process.env.REACT_APP_APIURL}/api/register`, signupdata);
      if (apiresp.data.success === true) {
        toast.success("Registration successful");
        recaptchaRef.current.reset();
        navigate("/thanks");
      } else {
        toast.error("Error while signing up, try again");
        recaptchaRef.current.reset();
      }
    } catch (e) {
      toast.error(e.message);
      recaptchaRef.current.reset();
    }
    setLoading(false);
  };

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
            <li className="active">Signup Page</li>
          </ol>
        </div>
      </div>

      <div className="register">
        <div className="container">
          <h2>Register Here</h2>
          <div className="login-form-grids">
            <h5>profile information</h5>
            <form name="form1" onSubmit={handlesubmit}>
              <input
                type="text"
                placeholder="Name..."
                name="pname"
                required
                onChange={(e) => setpname(e.target.value)}
              />
              <input
                type="text"
                placeholder="Phone..."
                name="ph"
                required
                onChange={(e) => setphone(e.target.value)}
              />
              <h6>Login information</h6>
              <input
                type="email"
                placeholder="Email Address(Username)"
                required
                name="em"
                onChange={(e) => setuname(e.target.value)}
              />
              <input
                type="password"
                placeholder="Password"
                required
                name="pass"
                onChange={(e) => setpass(e.target.value)}
              />
              <input
                type="password"
                placeholder="Password Confirmation"
                required
                name="cpass"
                onChange={(e) => setcpass(e.target.value)}
              />
              <div className="register-check-box">
                <div className="check">
                  <label className="checkbox">
                    <input
                      type="checkbox"
                      name="checkbox"
                      onChange={(e) => setterms(e.target.checked)}
                    />
                    <i> </i>I accept the terms and conditions
                  </label>
                </div>
              </div>
              <div style={{ margin: "10px 0" }}>
                <ReCAPTCHA sitekey={process.env.REACT_APP_RECAPTCHA_SITE_KEY} ref={recaptchaRef} />
              </div>
              <button 
  type="submit" 
  className="signup-btn"
  disabled={loading}
>
  {loading ? (
    <span className="loading-spinner"></span>
  ) : (
    "Create Account"
  )}
</button>

            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Signup;
