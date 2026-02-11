import React from "react";
import { BrowserRouter } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Main from "./Main.jsx";
import { PanierProvider } from "./Context/PanierContext.jsx";
import { UserProvider } from "./Context/UserContext.jsx";

function MyAppLaunch() {
  return (
    <UserProvider>
      <PanierProvider>
        <BrowserRouter>
          <Header />
          <Main />
          <Footer />
        </BrowserRouter>
      </PanierProvider>
    </UserProvider>
  );
}

export default MyAppLaunch;
