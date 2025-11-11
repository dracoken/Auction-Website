import ReactDom from "react-dom";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import {
  Navbar,
  Collapse,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuHandler,
  MenuList,
  MenuItem,
} from "@material-tailwind/react";
 
import { Bars3Icon } from "@heroicons/react/24/outline";
import NotifacationBell from "./notifacationBell";

export function NavbarCompoent() {
  const navigate = useNavigate();
  ///const location = useLocation(); //stores information(username) on the user that's currently logged in. undefined if no one is logged in
  const userLoggedIn = localStorage.getItem("username");
  const [openMenu, setOpenMenu] = useState(false);
  const [openNav, setOpenNav] = useState(false);
  const [lang,setLang] = useState("");
  
  // Move to Page Functions for onClick events
  
  const moveToNewListingPage = (event) =>
    {
      navigate("/newListing");
    } 

  const moveToHomePage = (event) =>
    {
      navigate("/home");
    }
  
  const moveToBidPage = (event) =>
  {
    navigate("/placeBid");
  }

  const logOut = () =>
  {
    localStorage.removeItem("userID");
    sessionStorage.removeItem("userID");
    navigate("/");
  }


  useEffect(() => {
    window.addEventListener(
      "resize",
      () => window.innerWidth >= 960 && setOpenNav(false),
    );
  }, []);
 
// Top row of navigation bar, always shown
  const navList = (
    <ul className="mb-4 mt-2 flex flex-col gap-2 lg:mb-0 lg:mt-0 lg:flex-row lg:items-center lg:gap-6">

      <Typography
        as="li"
        variant="small"
        color="blue-gray"
        className="p-1 font-medium text-xl"
      >
        <a onClick={moveToHomePage} className="flex items-center">
          Home
        </a>
      </Typography>


      <Typography
        as="li"
        variant="small"
        color="blue-gray"
        className="p-1 font-medium text-xl"
        
      >
        <a onClick={moveToNewListingPage} className="flex items-center">
          New Listing
        </a>
      </Typography>

      <Typography
        as="li"
        variant="small"
        color="blue-gray"
        className="p-1 font-medium text-xl"
      >
        <a className="flex items-center">
          My Listings
        </a>
      </Typography>

      <Typography
        as="li"
        variant="small"
        color="blue-gray"
        className="p-1 font-medium text-xl"
      >
        <a className="flex items-center">
          My Bids
        </a>
      </Typography>

      

    </ul>
  );

 
  return (
    <Navbar className="mx-auto max-w-screen-xl px-4 py-2 lg:px-8 lg:py-4 bg-purple-200 border-2 border-blue-700 mt-2">
      <div className="flex items-center justify-between text-blue-gray-900">


        <Typography
          as="a"
          href="#"
          className="mr-4 cursor-pointer py-1.5 text-xl font-bold"
        >
          Ye Olde Trading Poste
        </Typography>

        <div className="mr-4 hidden lg:block">{navList}</div>
        
        <div className="flex items-center gap-2 lg:flex">
          <NotifacationBell/>
          <button 
            type="button" 
            onClick={logOut} 
            className="flex items-center align-center border-2 bg-[#69eded] font-bold rounded-3xl px-4 py-1">
            LOG OUT
          </button>
          
        </div>
      </div>

        
  
      
      

    </Navbar>
  );
}