import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";

function ActivateAccount() {
  const [params] = useSearchParams();
  const code = params.get("code");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  async function accountactivate() {
    try {
      const apiresp = await axios.put(
        `${process.env.REACT_APP_APIURL}/api/activate`,
        { code } // PUT body with code
      );
      if (apiresp.data.success === 1) {
        toast.success("Account activated!");
        setMsg("Account activated successfully. Redirecting to login...");
        setTimeout(() => {
          navigate("/login");
        }, 2500);
      } else {
        setMsg(apiresp.data.message || "Activation failed.");
      }
    } catch {
      setMsg("Server error occurred, please try again.");
    }
  }

  useEffect(() => {
    if (code) accountactivate();
    else setMsg("No activation code provided.");
  }, [code]);

  return (
    <>
      <div className="breadcrumbs">
        <div className="container">
          <ol className="breadcrumb breadcrumb1 animated wow slideInLeft" data-wow-delay=".5s">
            <li><Link to="/"><span className="glyphicon glyphicon-home" aria-hidden="true"></span>Home</Link></li>
            <li className="active">Activate Account</li>
          </ol>
        </div>
      </div>
      <div className="products">
        <div className="container">
          <div className="agileinfo_single">
            <h1>{msg}</h1>
            <div className="clearfix"></div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ActivateAccount;
