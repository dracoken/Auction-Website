import React, { useRef, useState,useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import marketplace from '../assets/home-page-bg.png';

const loginPage = () =>
    {
        const navigate = useNavigate(); //setting up way to navigate to next page
        const [username, setUsername] = useState("");
        const [password, setPassword] = useState("");
        const [rememberMe, setRememberMe] = useState(false);

        const autoLogin = useEffect( () =>
        {
            if(localStorage.getItem("userID") != undefined)
            {
                navigate("/home");
            }
        },[])
        

        const usernameUpdate = (event) =>  //event is the event object that's being pass by the onchange attribute (react attirbute)
        {
            setUsername(event.target.value); //
            //console.log(username);
        }
        const passwordUpdate = (event) =>
        {
            setPassword(event.target.value);
            //console.log(password);
        }

        const rememberMeUpdate = (event) =>
        {
            //console.log(event);
            setRememberMe((prev) =>{ return(event.target.checked)}); //checkbox use checked to store their value rather than value attribute
        }

        const moveToRegistrationPage = (event) =>
        {
            navigate("/registerUser");
        } 

        const loginAttempt = async (event) => //this is the submit event object that's being passed through here, through the onClick attribute. 
        {
            //console.log(username);
            //console.log(password);
            //console.log(rememberMe);

            const loginTest = await fetch("/api/loginUser",
                {
                    method:"POST",
                    headers:
                    {
                        "content-type":"application/json",
                    },
                    body: JSON.stringify({
                        username:username,
                        password:password,
                    }),
                }
            ).then((res) => res.json())
            .then((data) =>
            {
                const loggedIn = data.signIn;
                const userID = data.userID;
                //console.log(loggedIn);
                //console.log(`test ${rememberMe}`)
                if(loggedIn == true)
                {
                    if(rememberMe == true)
                    {
                        localStorage.setItem("userID",userID);
                        sessionStorage.setItem("userID",userID);
                    }
                    else
                    {
                        localStorage.removeItem("userID");
                        sessionStorage.setItem("userID",userID);
                    }
                    navigate("/home");//this lets us navigate between different react compoents
                }
                else
                {
                    console.log("fail"); //add notifacation popup that lets the user know that they didn't log in secuessfully
                    //either make this apperant with condiontal css, that shows up only when the login fails
                    //, popup notifcation that lets them know, or do both if its not too busy.
                }
            });

            setPassword("");
            setUsername("");
        }
            //h-dvh and w-dvw
            //bg-[#cbd5c6] bg-opacity-70 or bg-[#cbd5c6] opacity-65 //backdrop filter dosen't really like hexcodes in tailwind. works much better with rgba values
            //rgba of form background = rgba(203, 213, 198, 0.8) swapping to white to see how that looks
            //backdrop-blur-[10px]
            //bg-[url(../assets/marketplace4.jpg)] bg-no-repeat bg-cover bg-center

            //this form still needs to be centered properly
        return(
        <>
            <div className="block h-dvh w-dvw bg-[url(../assets/home.gif)] bg-no-repeat bg-cover bg-center">
                <form className="block relative left-[33vw] top-[25vh] h-[50vh] w-[37vw] bg-[rgba(255, 255, 255, 0.15)] backdrop-blur-[9px] inset-shadow-[100vw_100vh_0_rgba(203,213,198,0.65)] rounded-3xl text-[rgba(24, 32, 49, 1)]">
                    <h6 
                        className="block relative left-[5%] top-[12%] w-[90%] text-[2em] text-center font-bold">
                        Login
                    </h6>

                    <label 
                        className="block relative left-[5%] top-[15%] font-bold">
                        Username:
                    </label>

                    <input 
                        type="text" 
                        id="username" 
                        value={username} 
                        onChange={usernameUpdate}
                        placeholder="Enter Username" 
                        className="block relative left-[5%] top-[15%] w-[90%] border-1 border-[rgba(24, 32, 49, 1)] border-style-solid rounded-3xl pl-[1ch] pr-[1ch]">
                    </input>


                    <label 
                        className="block relative left-[5%] top-[15%] font-bold">
                        Password:
                    </label>


                    <input 
                        type="text" 
                        id="password" 
                        value={password} 
                        onChange={passwordUpdate}
                        placeholder="Enter Password"
                        className="block relative left-[5%] top-[15%] w-[90%] border-1 border-[rgba(24, 32, 49, 1)] border-style-solid rounded-3xl pl-[1ch] pr-[1ch]">
                    </input>


                    <div className="block relative left-[5%] top-[18%] w-[90%]">
                        <input type="checkbox" onChange={rememberMeUpdate}></input>
                        <label className="pl-2">
                            Remember me?
                        </label>
                    </div>
                    <button 
                        type="button" 
                        onClick={loginAttempt} 
                        className="block relative left-[5%] top-[18%] w-[90%] h-[7.5%] bg-[#644F92] font-bold rounded-3xl">
                        Login
                    </button>
                    
                    <label 
                        onClick={moveToRegistrationPage} 
                        className="block relative left-[5%] top-[18%] w-fit font-bold hover:text-blue-500">
                        Create an account
                    </label>
                
                </form>
            </div>
        </>
            
        );
    }
export default loginPage;  //this method works but 