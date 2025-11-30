import axios from "axios";
import { useState } from "react";
import { Link, useNavigate, useSearchParams} from "react-router-dom";
import { toast } from "react-toastify";
import "./Update.css"
function UpdateStatus() {
    const [params] = useSearchParams();
    const [newstatus,setnewstatus] = useState();
    const orderid = params.get("oid");
    const currstatus = params.get("currst");
    const navigate = useNavigate();
    async function handlesubmit(e)
    {
        e.preventDefault();
        try
        {
            const apidata ={orderid,newstatus}
            const apiresp = await axios.put(`${process.env.REACT_APP_APIURL}/api/updatestatus`,apidata)
            if(apiresp.data.success===1)
            {
               toast.success("Status updated successfully")
               navigate("/vieworders")
            }
            else if(apiresp.data.success===0)
            {
               toast.success("Status not updated")
            }
            else
            {
               toast.error("Some error occured, try again")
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
                            <Link to="/adminhome"><span className="glyphicon glyphicon-home" aria-hidden="true"></span>Admin Home</Link></li>
                        <li className="active">Update Status</li>
                    </ol>
                </div>
            </div>
            <div className="login">
                <div className="container">
                    <h2>Update Status</h2>
                 <div className="status-card">
  <form onSubmit={handlesubmit}>
    <div className="status-title">
      <b>Current Status :</b> <span>{currstatus}</span>
    </div>

    <select
      className="status-select"
      onChange={(e) => setnewstatus(e.target.value)}
    >
      <option value="">Choose New Status</option>
      <option>Packed</option>
      <option>Shipped</option>
      <option>In-Transit</option>
      <option>Out for Delivery</option>
      <option>Delivered</option>
      <option>Cancelled</option>
      <option>Returned</option>
    </select>

    <button className="status-btn" type="submit">
      Update Status
    </button>
  </form>
</div>

                </div>
            </div>
        </>
    )
}
export default UpdateStatus;