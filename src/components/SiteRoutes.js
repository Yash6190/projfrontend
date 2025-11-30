import { Route, Routes, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet";

import Login from "./Login";
import Home from "./Home";
import Signup from "./Signup";
import Thanks from "./Thanks";
import SearchUser from "./SearchUser";
import ListofUsers from "./ListofUsers";
import ManageCategory from "./ManageCategory";
import ManageProduct from "./ManageProduct";
import AdminHome from "./AdminHome";
import Categories from "./Categories";
import Products from "./Products";
import ProdDetails from "./ProdDetails";
import ChangePassword from "./ChangePassword";
import ShowCart from "./ShowCart";
import Checkout from "./Checkout";
import Ordersummary from "./Ordersummary";
import ViewOrders from "./ViewOrders";
import OrderItems from "./OrderItems";
import UpdateStatus from "./UpdateStatus";
import SearchResults from "./SearchResults";
import OrderHistory from "./OrderHistory";
import SubCategories from "./SubCategories";
import UserRouteProtector from "./UserRouteProtector";
import ContactUs from "./ContactUs";
import ActivateAccount from "./ActivateAccount";
import ResetPassword from "./ResetPassword";
import ForgotPassword from "./ForgotPassword";
import Practice from "./Practice";
import AboutUs from "./AboutUs";


function SiteRoutes() {
  const location = useLocation();

  const routeTitles = {
    "/": "Home",
    "/homepage": "Home ",
    "/login": "Login ",
    "/signup": "Signup ",
    "/thanks": "Thanks ",
    "/searchuser": "Search User ",
    "/listofusers": "List of Users ",
    "/managecategory": "Manage Category ",
    "/manageproduct": "Manage Product ",
    "/adminhome": "Admin Home ",
    "/categories": "Categories ",
    "/subcategories": "Subcategories ",
    "/changepassword": "Change Password ",
    "/products": "Products ",
    "/details": "Product Details ",
    "/contact": "Contact Us ",
    "/showcart": "Cart ",
    "/checkout": "Checkout ",
    "/ordersummary": "Order Summary ",
    "/vieworders": "View Orders ",
    "/orderitems": "Order Items ",
    "/updatestatus": "Update Status ",
    "/search": "Search Results ",
    "/orderhistory": "Order History "
  };

  let title = routeTitles[location.pathname];

  if (!title) {
    if (location.pathname.startsWith("/subcategories/")) {
      title = "Subcategories";
    } else {
      title = "React App";
    }
  }

  return (
    <>
      <Helmet>
        <title>{title}</title>
      </Helmet>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/homepage" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/thanks" element={<Thanks />} />
        <Route
          path="/searchuser"
          element={<UserRouteProtector CompName={SearchUser} />}
        />
        <Route
          path="/listofusers"
          element={<UserRouteProtector CompName={ListofUsers} />}
        />
        <Route
          path="/managecategory"
          element={<UserRouteProtector CompName={ManageCategory} />}
        />
        <Route
          path="/manageproduct"
          element={<UserRouteProtector CompName={ManageProduct} />}
        />
        <Route
          path="/adminhome"
          element={<UserRouteProtector CompName={AdminHome} />}
        />
        <Route path="/categories" element={<Categories />} />
        <Route path="/subcategories/:catid" element={<SubCategories />} />
        <Route
          path="/changepassword"
          element={<UserRouteProtector CompName={ChangePassword} />}
        />
        <Route path="/products" element={<Products />} />
        <Route path="/details" element={<ProdDetails />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route
          path="/showcart"
          element={<UserRouteProtector CompName={ShowCart} />}
        />
        <Route
          path="/checkout"
          element={<UserRouteProtector CompName={Checkout} />}
        />
        <Route
          path="/ordersummary"
          element={<UserRouteProtector CompName={Ordersummary} />}
        />
        <Route
          path="/vieworders"
          element={<UserRouteProtector CompName={ViewOrders} />}
        />
        <Route
          path="/orderitems"
          element={<UserRouteProtector CompName={OrderItems} />}
        />
        <Route
          path="/updatestatus"
          element={<UserRouteProtector CompName={UpdateStatus} />}
        />
        <Route path="/search" element={<SearchResults />} />
        <Route
          path="/orderhistory"
          element={<UserRouteProtector CompName={OrderHistory} />}
        />
        <Route
          path="/activate"
          element={<UserRouteProtector CompName={ActivateAccount} />}
        />

         <Route path="/forgotpassword" element={<ForgotPassword />} />
      <Route path="/about" element={<AboutUs />} />

        <Route path="/resetpassword" element={<ResetPassword />} />
        <Route path="/practice" element={<Practice></Practice>}></Route>
      </Routes>
    </>
  );
}

export default SiteRoutes;
