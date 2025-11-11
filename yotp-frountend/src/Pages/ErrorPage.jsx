import ReactDom from "react-dom";
import React, { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import lost from '../assets/lost.jpg'; 

console.log("in errorPage.jsx");
const errorPage = () =>
    {
        const navigate = useNavigate(); //setting up way to navigate to next page
        
        /*
        const moveToHomePage = (event) => {
            navigate("/Home");
        } 
        */
        const moveToLoginPage = (event) => {
                navigate("/");
        } 

        
        return(
            <>
            <div className="h-screen w-screen bg-[url(../assets/lost.jpg)] bg-no-repeat bg-cover bg-center flex justify-center items-center">
                <form className="relative h-[40vh] w-[37vw] bg-[rgba(255, 255, 255, 0.15)] backdrop-blur-[9px] inset-shadow-[100vw_100vh_0_rgba(203,213,198,0.65)] rounded-xl text-[rgba(24, 32, 49, 1)] animate-pulse">
                    <h6 className="block relative left-[5%] top-[7%] w-[90%] text-[3vw] text-center font-bold">You seem to be lost Traveler...</h6>
                    <button type="button" onClick={moveToLoginPage} className="flex relative left-[25%] top-[15%] w-[50%] h-[7.5%] bg-[#617F77] font-bold rounded-3xl justify-center items-center">Return Home</button>
                </form>
            </div>
        </>
        );
    }
export default errorPage;