import ReactDom from "react-dom";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { data, Link, useNavigate } from "react-router-dom";
import ImageCarouselPreview from "../compoents/ImageCarouselPreview";
import ListingTimerCompoent from "./ListingTimerCompoent";
import { Radio } from "@material-tailwind/react";
function listing(props) //within the props we send over a callback function from the home page, its used to update the state of the parent
{
    const navigate = useNavigate();
    const milliseconds = 1000;
    const hourInSeconds = 3600;
    const minutesInSeconds = 60;

    const indexOnPage = props.keyValue; //key of listing of the map object that this compoent is being used in
    const listingID = props.listingInfo.listingID;
    const title = props.listingInfo.listTitle;
    const currentBid = `$${props.listingInfo.currentBid}`;
    const [imgs,setImgs] = useState([]);
    const [imageInFocus,setImageInFocus] = useState(0);
    const [imageDots,setImageDots] = useState([]);
    //const numOfImageDots = (JSON.parse(props.listingInfo.listImg).length);
    //console.log(JSON.parse(props.listingInfo.listImg).length);
  
    const moveToBidPage = async () => 
    {
        const syncBidIDStorage = (async listingID =>
        {
            return new Promise(async (res,error) =>
            {
                try
                {
                    sessionStorage.setItem("bidPageListingID",listingID)
                    res(sessionStorage.getItem("bidPageListingID"));
                }
                catch
                {
                    error("Error");
                }
            })

        });

        const data = await syncBidIDStorage(listingID);
        if(data != "Error")
        {
            navigate("/placeBid");
        }
        else
        {
            console.log("error");
        }
        
    }

    //converting timestamps into int
    const currentTime = parseInt(Date.now()/milliseconds );
    const expireDate = new Date(`${props.listingInfo.listExpirationTimestamp}`);
    const expireTime = parseInt(expireDate.getTime()/milliseconds );//this will have to be a either a milasecond format of the date object, or a second represetation
    
    
    let [timeRemaining,setTimeRemaning] = useState(expireTime-currentTime);
    //let [timeRemaining,setTimeRemaning] = useState(30);

    //time converting functions
    // let hoursRemain = (time) =>
    // {
    //     return parseInt(time/hourInSeconds);
    // }
    // let minutesRemain = (time) =>
    // {
    //     return parseInt((time - parseInt(hoursRemain(time)*hourInSeconds))/minutesInSeconds);
    // }
    // let secondsRemain = (time)=>
    // {
    //     return time - ((hoursRemain(time)*hourInSeconds) + (minutesRemain(time)*minutesInSeconds));
    // }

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

    const grabImg = useMemo(()=>
    {
        const imagePathsArray = JSON.parse(props.listingInfo.listImg);
        
        const aysncGenerateImages = async (pathArray) =>
        {
            const imgURLs = [];
            const fetchBinaryData = new Promise(async (res,rej) =>
            {
                pathArray.forEach(async element => {
                    const binaryDataRequest = await fetch("/api/testImg",
                        {
                            method:"POST",
                            headers:
                            {
                                "content-type":"application/json",
                            },
                            body:  JSON.stringify(
                            {
                                path:element,
                            }),
                        })
                        binaryDataRequest.text().then(blobData =>
                        {
                            const byteCharacters = atob(blobData.split(',')[1]); //Decoded the Base64 data from a string into byte data. Returns an byte array of the picture. (Done to seperate the byte data from the MIME info of the file, so that we can grab the size of the blob's byte array)
                            const byteNumbers = new Uint8Array(byteCharacters.length); //Creates a empty Byte array of the exact size of the image file sent
                            for (let i = 0; i < byteCharacters.length; i++) //Populates the Byte array of the new Blob image we are creating, with the contents on the image received from the fetch request
                            { 
                                byteNumbers[i] = byteCharacters.charCodeAt(i);
                            }
                            
                            const convertedIMGStringToBlob = new Blob([byteNumbers],{type:'image/jpeg'}); //create the blob object for the image on the client side, and redefine the MIME info
                            const  dataURL = URL.createObjectURL(convertedIMGStringToBlob);
                            const img = new Image();
                            img.src = dataURL;
                            const storeImgInArrayForStateUpdate = [img];
                            imgURLs.push(dataURL);
                            // setImgs([...imgs,img]); //allows for aync generation of images
                            setImgs((imgs)=>{return(imgs.concat(storeImgInArrayForStateUpdate))}); //allows for aync generation of images

                            // imgs.push(img); //bad setup because it mutates the state of the imgs useState variable. UseStates are suppose to be unmutable since it leads to the vitualDOM to have inconsistent behaviours 
                        });
                });
            });
            const what = await fetchBinaryData;
            return imgURLs;
        }
        

        const generateURLImageObjs = aysncGenerateImages(imagePathsArray);
    },[]);

    // useEffect(() =>
    //  {
    //     let interval = null;
    //     interval = setInterval(()=> //setInterval() is a task that gets readded to the task queue and moved to the call stack executed appromently at the set interval. Note ensure no deadlock occurs with the mircotask queue, so that this task actually gets executed 
    //     {
    //         setTimeRemaning(timeRemaining => (timeRemaining == 0) ? 0:timeRemaining - 1); //uses the previous state of the useState hook, to evaluate a if statement
    //         if(timeRemaining <= 0) //should trigger on the second render after listing expired
    //         {
    //             const requestCloseListing = fetch("/api/closeListing",
    //                 {
    //                     method:'PATCH',
    //                     headers:
    //                     {
    //                         "content-type":"application/json",
    //                     },
    //                     body:JSON.stringify(
    //                     {
    //                         listID:listingID,
    //                     }),
    //                 }
    //             );

    //             //should do a check here, that checks the status code of the fetch to make sure that the request was secessful in its update, 
    //             //before using this call back function from the parent compoent
    //             props.removeListingFromPage(indexOnPage);
    //         }
    //     }, 1000)
    //     return () => clearInterval(interval);
    //  }, [timeRemaining])
    //use a set interval that checks if the listing has expired

     const bubbleCallBackEndListing = (key)=>{ //callback function to remove listing from page
        props.removeListingFromPage(indexOnPage);
     }

    const swapNextImage = (key)=>
    {
        if((key+1) % (imgs.length) == 0)
        {
            setImageInFocus(0);
        }
        else
        {
            setImageInFocus((prev) => { return(prev + 1)});
        }
    }
    //Created a custom CSS class to handle the animation whenever the listing is about to expire. Refer to index.css for a futher explanation on how this works. 
    //P.S CSS and tailwind was being a bit fucky with the z-index on the card when it was in a grid so a work around was created to get the animation to appear while still getting padding to work
    //work around was seperating the call to the animation class into its own div element, then applying padding to the parent element so that the animation could "appear" outside of
    //the card, instead of it being stuck within the confines of the div dimensions basically padding wasn't working right.
    return(
        <>
                <div onClick={moveToBidPage} className={`relative mt-[10px] rounded-3xl z-1 p-[1%]`}>
                    <div className={`bg-purple-200 border-1 rounded-3xl w-[100%] h-[100%] p-[5%] ${(timeRemaining<=60 && timeRemaining > 1) ? 'listingEnding': `${listingEnded(timeRemaining)}`}`}>
                        <div className="relative grid items-center">
                            {imgs.map((image,key)=> {
                                if(imgs.length != 0)//null check
                                {
                                    return(
                                            <ImageCarouselPreview key={key} indexvalue={key} img={image} swapNextImage={swapNextImage} indexOfImageInFocus={imageInFocus} numberOfImageDots={imgs.length} isImageInFocus={(imageInFocus == key) ? true : false}/>
                                    )
                                }
                            })}
                        </div>
                        <ListingTimerCompoent listingInfo={props.listingInfo} removeListingFromPage={bubbleCallBackEndListing}/>
                    </div>
                </div>
        </>
    )
}

export default listing;