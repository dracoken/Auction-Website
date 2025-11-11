import React, { useEffect } from "react";
import ReactDom from "react-dom";
import { Link, useNavigate,useLocation } from "react-router-dom";
import { useState } from "react";

import Listing from "../compoents/ListingCompoent";
import { NavbarCompoent } from "../compoents/NavBar";
const homePage = () =>
    {
        const navigate = useNavigate();
        const [listings,setListings] =  useState(new Map([]));
        const [userID,setUserID] = useState(null);

        const grabUser = useEffect(()=>
            {
                //async function can't be directly called in react's useEffect hook, in this hook we do a workaround an indirectly call a async function
                //To indirectly call a async function, create a async function, and within that function create a nested function that returns a promise. 
                //Then in the outer function call the nested function. 
                const isUserLoggedIn = async ()=>
                {
                    //getItem() function is a very very quick async function. However down below we are forcing the function to be blocked/syncronous
                    const syncGrabUserID = ()=> //we create a promise here, when this promise resolves, it returns null if theres no user, or the userID
                    {
                        return new Promise((res)=>
                        {
                            if(localStorage.getItem("userID") != null) //local storage data persist after tab close
                            {
                                res(localStorage.getItem("userID"));
                            }
                            else if(sessionStorage.getItem("userID") != null) //session data is lost after tab close or tab refresh
                            {
                                res(sessionStorage.getItem("userID"));
                            }
                            else //user is not logged in
                            {
                                res(null);
                            }
                        });
                    }
        
                    const userIDInfo = await syncGrabUserID();
                    console.log(`user= ${userIDInfo}`);
                    if(userIDInfo != null)
                    {
                        setUserID(userIDInfo);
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


        const grabNewListings = () =>// call back function used to new listings. function will need to be modified to work with sorts, and search query
        {
            const grabData = fetch("/api/initalHomeListings").then((res) => res.json())
            .then((data) => {
                const newListings = new Map();
                for(let i = 0; i < data.listing30.length; i++)
                {
                    newListings.set(i,data.listing30[i]);
                }
                //console.log(newListings);
                setListings(new Map(newListings));
            });
        }

        const removeListingFromPage = (key) => //this is a callback function that we send to the listing compoent, which is called when a listing expires
        {
            if(listings.size > 0)
            {
                setListings((previousMap) =>
                {
                    const newMap = new Map(listings);
                    newMap.delete(key);
                    return newMap;
                });
            }
        }

        const grabNewListingsTimer = useEffect(() => //this gets ran after mount, calls grab listings at a set interval, grabs new listings
        {
            const newListings = setInterval(() =>
            {
                grabNewListings();
            },3000);
            return () => clearInterval(newListings);
        },[grabNewListings]);

        const fetchInitalListings = useEffect( () => //mounting function used to grab the inital listings that the pages loads with
        {
            const grabData = fetch("/api/initalHomeListings").then((res) => res.json())
            .then((data) => {
                const newListings = new Map();
                for(let i = 0; i < data.listing30.length; i++)
                {
                    newListings.set(i,data.listing30[i]);
                }
                //console.log(newListings);
                setListings(new Map(newListings));
            });
        },[]); //This useeffect only runs once when the page is first rendered, because it has no props attach to its second arguement. Second arguement is used to put a array of usestates that you want the use effect to trigger off of when they change/rerender 

        //            <div className="grid grid-cols-[repeat(4,1fr)] auto-rows-[minmax(0,10vh) gap-[20px] overflow-y-scroll overflow-x-hidden h-dvh w-dvw bg-amber-500 -z-1" >

        return(
        <>
            <NavbarCompoent/>

            <div className="grid grid-cols-[repeat(4,minmax(200px,1fr))] auto-rows-[minmax(0,1fr) gap-[18px] overflow-y-scroll overflow-x-hidden w-dvw bg-purple-700 z-0 mt-2" >
                {Array.from(listings.entries()).map(([key,value]) =>
                {
                    if(listings.size > 0)
                    {
                        //key is a special prop which dosen't get passed down to the compoent, 
                        //an additonal prop(keyValue) with the key from the map is required to pass the key down to the compoent
                        //https://react.dev/warnings/special-props
                        return(<Listing key={key} keyValue={key} listingInfo={listings.get(key)} removeListingFromPage={removeListingFromPage}/>);
                    }
                })}
            </div>
        </>
            
        );
    }
export default homePage;