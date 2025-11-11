import ReactDom from "react-dom";
import React, { useEffect,useNavigate,  useState } from "react";
import { BellIcon } from "@heroicons/react/24/outline";
const NotifacationBell = () =>
{

    const [notifacationNum, setNotifacationNum] = useState(4);
    //Lato very nice, every number is clear expect for 8
    //Goudy Old Stye, is very clean
    const navToNotifacationPage = () => //Will eventually be implemented so that the click event navigates you to the notifacation page 
    {
        console.log("test");
    }

    // const grabNewNotifacations useEffect( ()=> //can be lazy here on have the mount load done at the same useEffect as the polling
    // {
    //     //do either polling here to check whenever a new notifacation occurs or a webshocket implementation to do the same
    // },NotifacationNum);

    const notifacationDisplayed = (numOfNotifacations) => //we can try spliting this out into its own compoent
    {
        if(numOfNotifacations > 8)
        {
            return(
            <g transform="translate(16 7)">
                <circle cx="0" cy="0" r="6" fill="red" strokeWidth="1"/>
                <text fontFamily="Goudy Old Style" x="0" y="0" color="white" fontSize={8} fontSizeAdjust={0.56} textRendering="optimizeLegibility" textAnchor="middle" dominantBaseline="central" textLength={"0.5rem"} lengthAdjust="spacingAndGlyphs">{`9+`}</text>
            </g>)
        }
        else if(numOfNotifacations <= 8 && numOfNotifacations > 0)
        {
            return(
                <g transform="translate(16 7)">
                    <circle cx="0" cy="0" r="6" fill="red" strokeWidth="1"/>
                    <text fontFamily="Goudy Old Style" x="0" y="0" color="white" fontSize={8} fontSizeAdjust={0.56} textRendering="optimizeLegibility" textAnchor="middle" dominantBaseline="central" textLength={"0.25rem"} lengthAdjust="spacingAndGlyphs">{`${numOfNotifacations}`}</text>
                </g>)
        }
        else
        {
            return ``;
        }
    }
    const test2 = "8+";

    return(
        <>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor" onClick={navToNotifacationPage} className="size-7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
                {notifacationDisplayed(notifacationNum)}
            </svg>
        </>
    )
}

export default NotifacationBell;