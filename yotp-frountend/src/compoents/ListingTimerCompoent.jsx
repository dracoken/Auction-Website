import ReactDom from "react-dom";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { data, Link, useNavigate } from "react-router-dom";
import { twMerge } from 'tailwind-merge';

const ListingTimerCompoent = (props) =>
{
    const milliseconds = 1000;
    const hourInSeconds = 3600;
    const minutesInSeconds = 60;
    
    // const indexOnPage = props.keyValue; //key of listing of the map object that this compoent is being used in
    const listingID = props.listingInfo.listingID;
    const title = props.listingInfo.listTitle;
    const currentBid = `$${props.listingInfo.currentBid}`;
    const indexOnPage = props.keyValue; //key of listing of the map object that this compoent is being used in


    //converting timestamps into int
    const currentTime = parseInt(Date.now()/milliseconds );
    const expireDate = new Date(`${props.listingInfo.listExpirationTimestamp}`);
    const expireTime = parseInt(expireDate.getTime()/milliseconds );//this will have to be a either a milasecond format of the date object, or a second represetation
            
    //time converting functions
    let hoursRemain = (time) =>
    {
        return parseInt(time/hourInSeconds);
    }
    let minutesRemain = (time) =>
    {
        return parseInt((time - parseInt(hoursRemain(time)*hourInSeconds))/minutesInSeconds);
    }
    let secondsRemain = (time)=>
    {
        return time - ((hoursRemain(time)*hourInSeconds) + (minutesRemain(time)*minutesInSeconds));
    }

    let listingEnded = (time) =>  //function used for animation when listing expires
    {
        if(time <= 1)
        {
            return (`animate-ping`);
        }
        else
        {
            return(``);
        }
    }

    let [timeRemaining,setTimeRemaning] = useState(expireTime-currentTime);
    
    useEffect(() =>
    {
        let interval = null;
        interval = setInterval(()=> //setInterval() is a task that gets readded to the task queue and moved to the call stack executed appromently at the set interval. Note ensure no deadlock occurs with the mircotask queue, so that this task actually gets executed 
        {
            setTimeRemaning(timeRemaining => (timeRemaining == 0) ? 0:timeRemaining - 1); //uses the previous state of the useState hook, to evaluate a if statement
            if(timeRemaining <= 0) //should trigger on the second render after listing expired
            {
                const requestCloseListing = fetch("/api/closeListing",
                    {
                        method:'PATCH',
                        headers:
                        {
                            "content-type":"application/json",
                        },
                        body:JSON.stringify(
                        {
                            listID:listingID,
                        }),
                    }
                );

                //should do a check here, that checks the status code of the fetch to make sure that the request was secessful in its update, 
                //before using this call back function from the parent compoent
                props.removeListingFromPage(indexOnPage);
            }
        }, 1000)
        return () => clearInterval(interval);
    }, [timeRemaining])
    //use a set interval that checks if the listing has expired
    return(
    <>
        <h3>{title}</h3>
        <p>Time Remaining</p>
        <p>{hoursRemain(timeRemaining)}hr {minutesRemain(timeRemaining)}min {secondsRemain(timeRemaining)}seconds</p>
        <p>{currentBid}</p>

    </>)
}
export default ListingTimerCompoent;
