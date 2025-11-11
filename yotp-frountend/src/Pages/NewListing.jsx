import React, { useEffect, useMemo, useRef, useState } from "react";
import ReactDom from "react-dom";
import { Link, useNavigate, useLocation } from "react-router-dom";

import {
    Typography,
} from "@material-tailwind/react";
import { NavbarCompoent } from "../compoents/NavBar";
import ImageCarousel from "../compoents/ImageCarousel";

const newListing = () =>
{
    const [imgFiles,setImgFiles] = useState([]);  //using a useState so that the image can be previewed before its uploaded
    const [userID,setUserID] = useState(null);
    const [imageInFocus,setImageInFocus] = useState(0);
    const [imageDots,setImageDots] = useState([]);
    
    const navigate = useNavigate();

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
    
    const moveToHomePage = (event) =>
    {
        navigate("/home");
    }
    

    const previewImage =  (event) =>
    {
        const images = event.target.files;
        //setImgFiles((prev) => {return([])}); //resets the useState, if not lazy can added a if statement in the for loop checking the size of the array, if 0 assign an array of one value, else append URL object to useState Array 
        for(let i=0;i<images.length;i++) //creates temp URLs that we use to preview images on page
        {
            //this structure allows us to update the useState vairble using the values from their previous render.
            setImageDots((prev) => {
                return(prev.concat([i]));
            });
            setImgFiles((prev) => ([
                ...prev, //short hand for copy all previous info in the state.
                URL.createObjectURL(images[i]) 
            ]));
        }
    }

    const swapNextImage = (eventTrigger)=>
    {
        eventTrigger.preventDefault(); //stops the form trying to send the information right away and potential nav to that page after verifiying

        if((imageInFocus+1) % (imgFiles.length) == 0)
        {
            setImageInFocus(0);
        }
        else
        {
            setImageInFocus((prev) => { return(prev + 1)});
        }
    }

    const swapPreviousImage = (eventTrigger)=>
    {
        eventTrigger.preventDefault(); //stops the form trying to send the information right away and potential nav to that page after verifiying
        if((imageInFocus) - (imgFiles.length-1) <= -(imgFiles.length-1))
        {
            setImageInFocus(imgFiles.length-1);
        }
        else
        {
            setImageInFocus((prev) => { return(prev - 1)});
        }
    }



    const attemptToCreateListing = async (eventTrigger) => //different way of grabbing information from forms
    {
        eventTrigger.preventDefault(); //stops the form trying to send the information right away and potential nav to that page after verifiying
        const fileReader = new FileReader();
        var listingName = eventTrigger.target.name.value;  //target is a attribute thats attached to all events, it allows you to grab info from the event thats taking place
        const listingDescription = eventTrigger.target.description.value;//value grabs the value of the attribute you assign to your event. in this case assigning a name to the name did this for us
        const images = eventTrigger.target.images.files; //could be one or multiple, its an filelist object being returned here, we're using the flies attribute here rather than the value attribute, because the value attribute would only grab the first file's information due to our form's file input having the multiple attribute added to it
        const listingStartingBid = eventTrigger.target.startingBid.value;

        const numOfImages = images.length;
        const imageBlobArray = [];

        console.log(`name = ${listingName}`);
        console.log(`listing description = ${listingDescription}`);
        console.log(`starting bid = ${listingStartingBid}`);
        for(var i=0;i<numOfImages;i++) //grabing the file paths which will eventually need to be connected to the S3 db that we will have to setup
        {
            console.log(images);
            const imageNameMinusFileType = (images[i].name).substring(0,(images[i].name).indexOf(".")); //removing the file type from the string
            // console.log(imageNameMinusFileType);
            const makeURL = URL.createObjectURL(images[i]);
            const blobData = await fetch(`${makeURL}`).then(async res => await res.blob());
            //console.log(blobData)
            const convertToBase64String = await blobToBase64(blobData);
            const imageBlob = {
                type:"image/png",
                name:`${imageNameMinusFileType}.txt`,
                data:convertToBase64String,
            }
            imageBlobArray.push(imageBlob);
        }
        const attemptCreateListing = await fetch("/api/newListing",
            {
               method:"POST",
               headers:
               {
                "content-type":"application/json",
               },
               body: JSON.stringify({
                    data:
                    {
                        sellerID:Number(userID),
                        listingName:listingName,
                        listingDesc: listingDescription,
                        listingStartingBid: Number(listingStartingBid),
                        listingImages:imageBlobArray,
                    },
                })  
            }
        ).then(res=>res.json().then(data =>
        {
            console.log(data.success);
            if(data.success=="true")  
            {
                moveToHomePage();
            }
            else
            {
                console.log("fuck");
            } 
        }));       
    }

    const blobToBase64 = async (blobData) =>
    {
        return (new Promise((resolve, reject) =>
        {
            const fileReader = new FileReader();
            try {
                
                fileReader.onload = ((e) =>
                {
                    const fileContents = e.target.result;
                    
                    console.log(e.target.result);
                    //console.log("test if data good");
                    //const removingExcessContents = fileContents.substring(fileContents.indexOf(",")+1,fileContents.length-1);
                    //console.log("test substring");
                    resolve(fileContents);
                });
  
              } catch (e) {
                console.warn(e.message)
                reject(e.message);
              }
              const fileContents = fileReader.readAsDataURL(blobData);        
        }));
    }

    let isImageVisableDynamicCSS = (imgIndex) =>
    {
        return((imageInFocus == imgIndex) ? ``:`hidden`);
    };

    const createImageDotHtmlElement = imageDots.map((element) =>
    {
        return(<span key={element} className={`bg-red-100`}>{(imageInFocus == element) ? "•" : "◦"}</span>);
        // return(<span key={element} className={`inline bg-red-100 ${isImageVisableDynamicCSS}`}>{<span><ImageDot filled={(props.indexOfImageInFocus == element) ? true : false}/></span>}</span>);

    });



    return(
        <>
            <NavbarCompoent/>
            <div className="block h-[dvh] w-[100%] bg-purple-700 pt-6 pb-6 mt-2">
                <form onSubmit={attemptToCreateListing} className="block relative border-4 border-blue-700 mx-auto h-[100%] w-[60%] bg-purple-300 rounded-3xl pl-10 pr-10 pt-8 pb-8">
                    <h6 
                        className="block left-[5%] top-[5%] w-[100%] text-[2em] text-center font-bold">
                        List an item for Sale:
                    </h6>

                    <label 
                        className="text-black text-lg block">
                        Name of Listing: 
                    </label>
                    
                    <input 
                        type="text" 
                        name="name" 
                        className="block relative bg-purple-200 w-[100%] border-1 border-[rgba(24, 32, 49, 1)] border-style-solid rounded-3xl pl-[1ch] pr-[1ch]"
                        placeholder="Item you're trying to Sell">
                    </input>
                

                    <label 
                        className="text-black text-lg">
                        Description: 
                    </label>
                    
                    <textarea 
                        name="description" 
                        rows="2"
                        className="block relative bg-purple-200 w-[100%] border-1 border-[rgba(24, 32, 49, 1)] border-style-solid rounded-3xl pl-[1ch] pr-[1ch] py-0.5"
                        placeholder="Enter Description of Item here">
                    </textarea>

                  <span>
                        <label 
                            className="inline text-black text-lg">
                            Choose an image(s) of the Item: 
                        </label>
                        <input 
                            type="file" 
                            className="block relative bg-purple-200 w-[100%] border-1 border-[rgba(24, 32, 49, 1)] border-style-solid rounded-3xl pl-[1ch] pr-[1ch]"
                            name="images" 
                            onChange={previewImage}
                            accept="image/png, image/jpeg" multiple>
                        </input>
                        <div className="grid"> 
                            {imgFiles.map((image,index)=> {
                                if(imgFiles.length != 0)//null check
                                {
                                    //preview image section, style here. image object represents each indulvisual URL_Object within the imgFiles useState.
                                    //Gets set in the preview image function 
                                    return(
                                            // <ImageCarousel key={index} indexvalue={index} img={image} swapNextImage={swapNextImage} indexOfImageInFocus={imageInFocus} numberOfImageDots={imgFiles.length} isImageInFocus={(imageInFocus == index) ? true : false}/>
                                        <>
                                            <div className={`clumpedTogether ${isImageVisableDynamicCSS(index)}`}>
                                                <img key={index} src={image} className={`${isImageVisableDynamicCSS(index)}`}/>
                                            </div>
                                            <span className="flex-row content-stretch">
                                            {/* <span className="grid-col-[10%_80%_10%] w-[100%] bg-amber-900"> */}
                                                <button className={` w-[10%] ${isImageVisableDynamicCSS(index)}`} onClick={swapPreviousImage}> {"<"}</button>
                                                {/* <span className={`absolute w-[80%] bg-blue-300 ${isImageVisableDynamicCSS(index)}`}>f </span> */}
                                                <button className={`w-[10%] ${isImageVisableDynamicCSS(index)}`} onClick={swapNextImage}>{">"}</button>
                                            </span>
                                            <span className={`${isImageVisableDynamicCSS(index)}`}>{createImageDotHtmlElement}</span>
                                         </>

                                    )}    
                                }
                            )}
                        </div>

                        {/* <img
                            src={imgFiles}
                            alt="Upload Image"
                            className={(imgFiles.length > 0) ? `block`:`hidden`}
                        /> */}
                  </span>
                    
                    <label 
                        className="block text-black text-lg">
                        Enter a Starting Bid: 
                    </label>
                    
                    <input 
                        type="number" 
                        name="startingBid" 
                        placeholder="$0.00"
                        className="block relative bg-purple-200 w-[100%] border-1 border-[rgba(24, 32, 49, 1)] border-style-solid rounded-3xl pl-[1ch] pr-[1ch]">
                    </input>

                    <span className="flex flex-row justify-center gap-x-[5%] mt-[10%]">

                        <button 
                            type="submit" 
                            value="Submit" 
                            className="inline bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-8 w-[20%] rounded-3xl">
                            Submit
                        </button>
                        

                        <button
                            className="inline bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-8 w-[20%] rounded-3xl"
                            type="button"
                            onClick={moveToHomePage}>
                            Cancel
                        </button>

                        
                    </span>
                
                    

                </form>
            </div>
        </>
    );
}

export default newListing;