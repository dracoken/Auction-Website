import React from "react";
import ReactDom from "react-dom";
import { Link, useNavigate } from "react-router-dom";
import Listing from "../compoents/ListingCompoent";
 
console.log("in page.jsx");
const page = () =>
    {

        const navigate = useNavigate();

        const clickButton = async () =>
        {
            console.log("clicked button");

            /*
            *   Tutorial - Communicating to the backend aka fetch/promise requests - Frontend setup
            *   
            *   This is 1 of 2 tutorials required inorder to have the frontend communicate with the backend.
            *   backend tutorial can be found in exampleAPI.js file within the api folder in the backend/server folder.
            * 
            *   all fetch are promises, and promises are a async call to a endpoint on the internet which can either suceed or fail.
            *   Wheter the fetch/promise fails is based on the logic of the endpoint you're calling,
            *   if you have permissions to do what you want to at that endpoint,
            *   or if the promise couldn't connect to the endpoint.
            * 
            *   fetch("/urlPath",{optional configs for request you send})
            * 
            *   Common configs to know for this project - fetch/promise
            *   Offical docs if you want it: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
            *   Note: configs, are set in a key value array. and configs are optional...depending on the CRUD operation you're preforming. 
            *   (ie get request dosen't have a body, but you will need them for update, post, or deleate request)
            * 
            *   method:    - defines the type operation your requesting the server to do. In our case CRUD
            *   header: {} - should be placed after your method. you set all your request header configs in here.
            *               => Header config you will be most for this project is 'content-type':'application/json' this tells the server 
            *                  that your sending them either json, or an app to interact with.
            *   body:      - contents of the data your sending to the server, are setup here. 
            *               => if your sending json here you will have to stringify the json inorder to send the json over to the server
            * 
            *   Accessing data from the fetch request
            *       .then( (resolve, reject) => callback_Function)     - Whenever the promise resolves or rejects
            *                                                            it will then add the callback function define in the then() function 
            *                                                            to the aysnc call stack to execute. 
            *                                                            The callback function that's added to the stack, will be another promise object.
            *                                                          - https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/then
            *                                           
            *       .finally((resolve, reject) => callback_Function)  - Very simular to .then() only differebce is that this callback function will be called last everytime,
            *                                                           and create another promise object to the stack. 
            *                                                           Only case where it dosen't is if there's is a .catch() on the same level, 
            *                                                           and it gets triggered.
            *                                                         - https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/finally
            *       
            *       .catch((error)=>callback_function)                - Got lazy
            *                                                           The catch() method of Promise instances schedules a function to be called when the promise is rejected. 
            *                                                           It immediately returns another Promise object, 
            *                                                           allowing you to chain calls to other promise methods. 
            *                                                           It is a shortcut for then(undefined, onRejected).
            *                                                         - https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/catch
            * 
            *   IMPORTANT NOTE: fetches and promises don't enately tell you if the request failed or not. you will have to implement checks that
            *   this yourself.
            * 
            *   
            *      
            */

            // const test = fetch("/api/exampleAPI",
            //     {
            //         method:"POST",
            //         headers: 
            //         {
            //             "content-type":"application/json",
            //         },
            //         body: JSON.stringify(
            //         {
            //             username:"test3",
            //             password:"123",
            //             email:"testemail3",    
            //         })
            //     }
            // ).then(res => res.json()).then(data => console.log(data));

            // const getTest = fetch("api/exampleAPI",
            //     {
            //         method:"GET",
            //         headers:
            //         {
            //             "content-type":"application/json",
            //         }
            //     }
            // ).then(res => res.json()).then(data => console.log(data));

            const loginTest = fetch("/api/loginUser",
                {
                    method:"POST",
                    headers:
                    {
                        "content-type":"application/json",
                    },
                    body: JSON.stringify({
                        username:"test2",
                        password:"123",
                    }),
                }
            ).then((res) =>{
                const statusCode = res.status;
                if(statusCode == 200)
                {
                    console.log("success"); //comeback to - redirect to home page
                }
                else
                {
                    console.log("fail"); //comeback to - show fail loggin and cancel the default behavior of the form
                }
            });
        }
        //            <div className="grid grid-cols-[repeat(4,1fr)] auto-rows-[minmax(0,10vh) gap-[20px] overflow-y-scroll overflow-x-hidden h-dvh w-dvw bg-amber-500 -z-1" >

        return(
        <>
            <button onClick={clickButton}>Test if we can api call express</button>

            <div className="grid grid-cols-[repeat(4,1fr)] auto-rows-[minmax(0,10vh) gap-[20px] overflow-y-scroll overflow-x-hidden h-dvh w-dvw bg-amber-500 z-0" >
                <Listing listingInfo={{title:"test Listing",expirationDate:250,largestBid:3664}}/>
                <Listing listingInfo={{title:"Test 2 Listing",expirationDate:67,largestBid:64}}/>
                <Listing listingInfo={{title:"Test 2 Listing",expirationDate:10,largestBid:64}}/>
                <Listing listingInfo={{title:"Test 2 Listing",expirationDate:10,largestBid:64}}/>
                <Listing listingInfo={{title:"Test 2 Listing",expirationDate:10,largestBid:64}}/>
                <Listing listingInfo={{title:"Test 2 Listing",expirationDate:10,largestBid:64}}/>
                <Listing listingInfo={{title:"Test 2 Listing",expirationDate:10,largestBid:64}}/>

            </div>
        </>
            
        );
    }
export default page;