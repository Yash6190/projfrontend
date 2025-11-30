import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";

function SearchResults() {
    const [prodsdata, setprodsdata] = useState([]);
    const [params] = useSearchParams();
    const stext = params.get("s");

    useEffect(() => {
        if (stext !== "") {
            searchprods();
        }
    }, [stext]);

    async function searchprods() {
        try {
            const apiresp = await axios.get(
                `${process.env.REACT_APP_APIURL}/api/searchproducts?q=${stext}`
            );

            if (apiresp.data.success === 1) {
                setprodsdata(apiresp.data.pdata);
            } else {
                setprodsdata([]);
            }
        } catch (e) {
            toast.error("Error Occurred " + e.message);
        }
    }

    return (
        <>
            <div className="breadcrumbs">
                <div className="container">
                    <ol className="breadcrumb breadcrumb1 animated wow slideInLeft">
                        <li>
                            <Link to="/">
                                <span className="glyphicon glyphicon-home"></span>
                                Home
                            </Link>
                        </li>
                        <li className="active">Search Results</li>
                    </ol>
                </div>
            </div>

            <div className="login">
                <div className="container">
                    {prodsdata.length > 0 ? (
                        <>
                            <h2>Search Results</h2>
                            <br />

                            {prodsdata.map((data, i) => (
                                <div key={i} className="col-md-4 top_brand_left">
                                    <div className="hover14 column">
                                        <div className="agile_top_brand_left_grid">
                                            <div className="agile_top_brand_left_grid1">
                                                <figure>
                                                    <div className="snipcart-item block">
                                                        <div className="snipcart-thumb">
                                                            <Link to={`/details?id=${data._id}`}>
                                                                <img
                                                                    height="125"
                                                                    alt=""
                                                                    src={`uploads/${data.picname?.[0]}`}
                                                                />
                                                                <p>{data.prodname}</p>
                                                            </Link>
                                                        </div>
                                                    </div>
                                                </figure>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </>
                    ) : (
                        <h2>No products found</h2>
                    )}
                </div>
            </div>
        </>
    );
}

export default SearchResults;
