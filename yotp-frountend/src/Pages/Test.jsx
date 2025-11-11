import React from "react";
import ReactDom from "react-dom";
import { Link } from "react-router-dom";
import { NavLink, Outlet } from "react-router-dom";
 
console.log("in test.jsx");
const test = () =>
    {
        return(
            <div className = "main-layout">
            <header>
                <nav>
                    <h1>Ye Olde Trading Poste</h1>
                    <NavLink to="/">Home</NavLink>
                    <NavLink to="/Test">Test</NavLink>
                </nav>
            </header>

            <main>
                <Outlet />
            </main>
        </div>
        );
    }
export default test;