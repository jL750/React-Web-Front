import React from "react";
import { BrowserRouter } from "react-router-dom";
import Menu from "./Menu.jsx";
import Main from "./Main.jsx";
import Footer from "./Footer.jsx";

function MyAppLaunch() {
  return (
    <BrowserRouter>
      <Menu />
      <Main />
      <Footer />
    </BrowserRouter>
  );
}

export default MyAppLaunch;
