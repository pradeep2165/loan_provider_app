import React from "react";
import { Link, useLocation } from "react-router";

const Navbar = () => {
  const loc = useLocation();
  const active = (p) => (loc.pathname === p ? "font-bold" : "");
  return (
    <nav className="p-4 bg-gray-100 flex gap-4">
      <Link to="/" className={active("/")}>
        LoanProducts
      </Link>
      <Link to="/Login" className={active("/Login")}>
        Login
      </Link>
    </nav>
  );
};

export default Navbar;
