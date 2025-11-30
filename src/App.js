import React from 'react';
import HeaderNav from './components/HeaderNav';
import AdminHeaderNav from './components/AdminHeaderNav';
import Footer from './components/Footer';
import SiteRoutes from './components/SiteRoutes';
import { ToastContainer } from 'react-toastify';
import { Helmet } from 'react-helmet';
import { useSelector } from "react-redux";
import axios from "axios";

axios.defaults.withCredentials = true;

function App() {

  // Fetch user data from Redux store
  const { user, isLoggedIn } = useSelector((state) => state.auth);

  return (
    <>
      <Helmet>
        <title>SuperMarket App</title>
        <meta name="description" content="SuperMarket e-commerce application" />
      </Helmet>

      <ToastContainer theme="colored" />

      {/* HEADER */}
      {!isLoggedIn ? (
        <HeaderNav />
      ) : user?.usertype === "admin" ? (
        <AdminHeaderNav />
      ) : (
        <HeaderNav />
      )}

      {/* ROUTES */}
      <SiteRoutes />

      {/* FOOTER */}
      <Footer />
    </>
  );
}

export default App;
