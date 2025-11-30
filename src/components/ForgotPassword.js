import axios from "axios";
import { useState } from "react";
import { Link} from "react-router-dom";
import { toast } from "react-toastify";
function ForgotPassword() {
    const [uname,setuname] = useState();
    const [loading, setLoading] = useState(false);


    async function handlesubmit(e)
    {
        e.preventDefault();
        setLoading(true);
        try
        {
            const apiresp = await axios.get(`${process.env.REACT_APP_APIURL}/api/forgotpassword?un=${uname}`)
            if(apiresp.data.success===1)
            {
                toast.success("Mail sent. Please check your email to reset password")
                 setLoading(false);
            }
            else if(apiresp.data.success===3)
            {
                toast.info("Invalid Username")
                 setLoading(false);
            }
            else
            {
                toast.error("Some error occured try again")
                 setLoading(false);
            }
        }
        catch(e)
        {
            toast.error("Error Occured " + e.message)
        }
    }
    return (
        <>
            <div className="breadcrumbs">
                <div className="container">
                    <ol className="breadcrumb breadcrumb1 animated wow slideInLeft" data-wow-delay=".5s">
                        <li>
                            <Link to="/"><span className="glyphicon glyphicon-home" aria-hidden="true"></span>Home</Link></li>
                        <li className="active">Forgot Password</li>
                    </ol>
                </div>
            </div>
            <div className="login">
                <div className="container">
                    <h2>Forgot Password</h2>
                    <div className="login-form-grids animated wow slideInUp" data-wow-delay=".5s">
                        <form name="form1" onSubmit={handlesubmit}>
                        <input type="email" name="em" placeholder="Email Address(Username)" required="" onChange={(e)=>setuname(e.target.value)} /><br/> 
                            <button type="submit" className="btn btn-secondary" disabled={loading}>
                            {
                                
                                loading ? "Submitting" : "Submit"
                            }
                            </button>
                            
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}
export default ForgotPassword;