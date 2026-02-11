import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Menu from "./Menu.jsx";


function Header () {
  return (
    <header>
        <Menu />
    </header>
    
  );
};

export default Header;
