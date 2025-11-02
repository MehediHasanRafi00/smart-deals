import React, { use } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../../Context/AuthContext";

const Navbar = () => {
  const { user, signOutUser } = use(AuthContext);

  const handleSignOut = () => {
    signOutUser().then().catch();
  };
  const links = (
    <>
      <li>
        <NavLink to={"/"}>Home</NavLink>
      </li>
      <li>
        <NavLink to={"/allProducts"}>All Products </NavLink>
      </li>
      {user && (
        <>
          <li>
            <NavLink to={"/myProducts"}>My Products</NavLink>
          </li>
          <li>
            <NavLink to={"/myBids"}>My Bids</NavLink>
          </li>
        </>
      )}
    </>
  );
  return (
    <nav className="bg-base-100 shadow-sm">
      <div className="navbar container mx-auto">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow font-semibold text-base"
          >
            {links}
          </ul>
        </div>
        <a className="btn btn-ghost text-2xl md:text-3xl font-bold">
          Smart<span className="text-gradient">Deals</span>
        </a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 font-semibold text-base">{links}</ul>
      </div>
      <div className="navbar-end">
        {user ? (
          <a onClick={handleSignOut} className="btn bg-gradient">
            Sign Out
          </a>
        ) : (
          <div className="space-x-2">
            <Link to={"/login"} className="btn btn-outline border-[#9F62F2] text-[#9F62F2] btn-secondary hover:text-white">
              Login
            </Link>
            <Link to={"/register"} className="btn bg-gradient ">
              Register{" "}
            </Link>
          </div>
        )}
      </div>
    </div>
    </nav>
  );
};

export default Navbar;
