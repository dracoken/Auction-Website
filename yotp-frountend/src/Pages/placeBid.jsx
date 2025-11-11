import React, { useEffect, useMemo } from "react";
import ReactDom from "react-dom";
import { Link, useNavigate,useLocation } from "react-router-dom";
import { useState } from "react";
import {
    Typography,
} from "@material-tailwind/react"

import { NavbarCompoent } from "../compoents/NavBar";

const PlaceBid = () => 
{
    const navigate = useNavigate();
    const [userID,setUserID] = useState(null);
    const [listing,setListing] = useState(null); 
        const onMountOfPage = useEffect(()=>
        {
            //async function can't be directly called in react's useEffect hook, in this hook we do a workaround an indirectly call a async function
            //To indirectly call a async function, create a async function, and within that function create a nested function that returns a promise. 
            //Then in the outer function call the nested function. 
            const isUserLoggedIn  = async ()=>
            {
                //getItem() function is a very very quick async function. However down below we are forcing the function to be blocked/syncronous
                const syncGrabUserID = ()=> //we create a promise here, when this promise resolves, it returns null if theres no user, or the userID
                {
                    return new Promise((res)=> //grabs userID and bidPageListingID syncourously
                    {
                        if(localStorage.getItem("userID") != null) //local storage data persist after tab close
                        {
                            
                            res([localStorage.getItem("userID"),sessionStorage.getItem("bidPageListingID")]);
                        }
                        else if(sessionStorage.getItem("userID") != null) //session data is lost after tab close or tab refresh
                        {
                            res([sessionStorage.getItem("userID"),sessionStorage.getItem("bidPageListingID")]);
                        }
                        else //user is not logged in
                        {
                            res(null);
                        }
                    });
                }
    
                const userIDInfo = await syncGrabUserID();
                console.log(`user= ${userIDInfo}`);
                if(userIDInfo[0] != null)
                {
                    setUserID(userIDInfo);
                    const list = fetch("/api/grabListing",
                        {
                            method:"POST",
                            headers:
                            {
                                "content-type":"application/json",
                            },
                            body:JSON.stringify({data:{listingID:userIDInfo[1]}})
                        },
                    ).then(res => res.json())
                    .then(data => 
                        {
                            setListing(data.listingData);
                        });
            
                }
                else
                {
                    navigate("/");
                }
            }

            isUserLoggedIn();

            
            return()=> //clean up function, useEffect fails/errors out if it dosen't get a function value return or an undefine value.
            {
                return undefined;
            }
        },[])
    //passing information about what listing we select using the useLocation hook, 
    //since we navigate pages using useNavigate hook
    // const location = useLocation();
    // const Title = use

    const moveToHomePage = (event) =>
    {
        navigate("/home");
    }
    const test = () =>
    {
        if (listing != null)
        {
                const varname = listing.listCreationTimestamp;
                console.log(varname);
        }
    
    }
    test();

    const bid = async(e)=>  
    {
        e.preventDefault();
        const bidValue = e.target.startingBid.value;
        const placingBid = await fetch("/api/placeBid",
            {
                method:"POST",
                headers:
                {
                    "content-type":"application/json",
                },
                body:JSON.stringify({
                    data:
                    {
                        listingID:listing.listingID,
                        bidderID:userID[0],
                        bidValue:bidValue,
                    }
                }),
                
                
            }
        )
        navigate("/home");

    }
    

    return(
        <>
            <NavbarCompoent/>
            <div className="block h-dvh w-[100%] bg-purple-700 pt-6 mt-2 pb-6">
                <div className="block relative border-4 border-black mx-auto h-[100%] w-[80%] bg-purple-300 rounded-3xl pt-8 pb-8">
                    <h6 className="block left-[5%] w-[100%] text-[2em] text-center font-bold">
                        Place a Bid
                    </h6>

                    <div className="block">

                        {/* Left side of Page, shows Title, Description, highBidder, currentBid
                            form is displayed underneath */}
                        <div className="inline-block w-[50%] bg-blue-300 border-4 border-blue-700 ml-8 mr-8 rounded-3xl pb-6">
                            <div className="text-[2em] font-bold">
                            <label className="block relative left-[5%] top-[5%] pl-10 pr-10 pt-8 pb-2">
                                Listing Title: {(listing != null) ? listing.listTitle : ""}
                            </label>
                            <label className="block relative left-[5%] top-[5%] pl-10 pr-10 pt-2 pb-2">
                                Listing Description: {(listing != null) ? listing.listDesc : ""}
                            </label>
                            <label className="block relative left-[5%] top-[5%] pl-10 pr-10 pt-2 pb-2">
                                Current Bid: ${(listing != null) ? listing.currentBid : ""}
                            </label>
                            </div>
                            {/* Form content, only includes Bid label, Bid input, and Submit button */}
                            <form onSubmit={bid} className="block mx-auto h-[100%] w-[80%] bg-purple-300 border-4 border-purple-700 rounded-3xl pl-10 pr-10 pt-8 pb-8">
                                <label 
                                    className="block text-black text-[1.5em] font-bold">
                                    Enter Bid Amount: 
                                </label>
                        
                                <input 
                                    type="number" 
                                    name="startingBid" 
                                    placeholder="$0.00"
                                    className="block relative bg-blue-300 w-[100%] border-1 border-[rgba(24, 32, 49, 1)] border-style-solid rounded-3xl pl-[1ch] pr-[1ch] ">
                                </input>

                                <span className="flex flex-row justify-center mt-[10%]">
                                    <button 
                                        type="submit" 
                                        value="Submit" 
                                        className="inline bg-green-500 hover:bg-green-700 text-white font-bold w-[40%] rounded-3xl">
                                        Submit
                                    </button>                      
                                </span>

                            </form>
                        </div>
                        {/* Right side of page, shows image and timeRemaining */}
                        
            
                        <div className="absolute inline-block h-[70%] w-[40%] rounded-3xls p-2">
                        
                            
                            <div className="bg-gray-500 h-[100%] border-4 rounded-3xl px-2 py-2">
                                <label>
                                    Image:
                                </label>
                                <img alt="loading" />
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
}

export default PlaceBid;