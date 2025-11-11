import React, { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import forestwsign from '../assets/forestwsign.jpg';
import test from "node:test";

const RegistrationPage = () =>
    {
        const navigate = useNavigate(); //setting up way to navigate to login page
        const [username, setUsername] = useState(""); //react hook is being used to store the value of what is inside the form
        const [password, setPassword] = useState(""); //react hook is being used to store the value of what is inside the form
        const [email, setEmail] = useState(""); //react hook is being used to store the value of what is inside the form
        const [loading, setLoading] = useState(false); // to track loading state
        const [errorMessage, setErrorMessage] = useState(""); // to display error messages
        //const [testing,setTest] = useState({animationCSS:``,textStyle:`text-green-200`});
        // var testing = {animationCSS:``,textStyle:`text-green-200`};

        
        const testing = useRef({animationCSS:"",textStyle:"text-green-200"});

        //event is the event object that's being passed by the onchange attribute (react attribute)
        const usernameUpdate = (event) => setUsername(event.target.value); //updating the state, causes rerender of the page
        const passwordUpdate = (event) => setPassword(event.target.value); //updating the state, causes rerender of the page
        const emailUpdate = (event) => setEmail(event.target.value); //updating the state, causes rerender of the page

        const moveToLoginPage = (event) =>
        {
            navigate("/"); //redirect to login page
        } 

        const validateForm = () => 
        { 
            //simple email validation
            testing.current = {animationCSS:"",textStyle:"text-green-400"};
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!username || !password || !email) { //validate that all forms are filled
                setErrorMessage("All fields are required.");
                testing.current = {animationCSS:"shakeX",textStyle:"text-red-400"};
                // testing = {animationCSS:"shakeX",textStyle:"text-red-400"};
                // setTest((prev) =>
                // {
                //     ({
                //         ...prev,
                //         animationCSS:`shakeX`,
                //         textStyle:`text-red-400`
                //     })
                // });
                return false;
            }
            
            if (!emailRegex.test(email)) {
                setErrorMessage("Please enter a valid email address.");
                testing.current = {animationCSS:"shakeX",textStyle:"text-red-400"};

                // setTest((prev) =>
                // {
                //     ({
                //         ...prev,
                //         animationCSS:`shakeX`,
                //         textStyle:`text-red-400`
                //     })
                // });
                return false;
            }
                setErrorMessage("");
                testing.current = {animationCSS:"",textStyle:"text-green-400"};
                // setTest((prev) =>
                // {
                //     ({
                //         ...prev,
                //         animationCSS:``,
                //         textStyle:`text-green-400`
                //     })
                // });
                return true;
        }
        const testCSSFailRegister = "shakeX text-red-400";
        const testCSSResetRegisterAttempt = "text-red-400"

        const validateFormNoRerender = () =>
        {
            if (!username || !password || !email) { //validate that all forms are filled
                testing.current = {animationCSS:"shakeX",textStyle:"text-red-400"};

                //setErrorMessage("All fields are required.");
                //testing.current = {animationCSS:"shakeX",textStyle:"text-red-400"};
                // setTest((prev) =>
                //     {
                //         ({
                //             ...prev,
                //             animationCSS:`shakeX`,
                //             textStyle:`text-red-400`
                //         })
                //     });
                return false;
            }

            //simple email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                testing.current = {animationCSS:"shakeX",textStyle:"text-green-400"};

                //testing.current = {animationCSS:"shakeX",textStyle:"text-red-400"};
                // setTest((prev) =>
                //     {
                //         ({
                //             ...prev,
                //             animationCSS:`shakeX`,
                //             textStyle:`text-red-400`
                //         })
                //     });
                //setErrorMessage("Please enter a valid email address.");
                return false;
            }
                testing.current = {animationCSS:"",textStyle:"text-green-200"};
                // setTest((prev) =>
                //     {
                //         ({
                //             ...prev,
                //             animationCSS:``,
                //             textStyle:`text-transparent`
                //         })
                //     });
            return true;
        }


        const registerUser = async (event) => //this is the submit event object that's being passed through here, through the onClick attribute. 
        {
            console.log(username);
            console.log(password);
            
            event.preventDefault(); // Prevents page reload
            //validateFormNoRerender();
            if (!validateForm()) return; // validate form before submission
            //setLoading(true);
            setErrorMessage(""); // reset error message before attempting to register
            
            try 
            {
                const registerTest = await fetch("/api/registerUser",
                    {
                        method:"POST",
                        headers:
                        {
                            "content-type":"application/json",
                        },
                        body: JSON.stringify({
                            username:username,
                            password:password,
                            email:email,
                        }),
                    }).then((res) => res.json()).then((data) =>{
                        if(data.state == "success")
                        {
                            console.log("success"); //comeback to - redirect to home page, pass the user id as a prop to the home page
                            navigate("/");
                        }
                        else
                        {
                            console.log("fail");
                            const errorData = data.message //comeback to - show fail loggin notifacation and cancel the default behavior of the form
                            setErrorMessage(errorData || "Registration failed. Please try again.");
                        }
                    });
                

                
            
            } catch (error) 
            {
                console.log("Error during registration:", error);
                setErrorMessage("An error occurred. Please try again later.");
            } finally {
                setLoading(false);
            }
        };

        return(
        <>
            
            <div className="block h-dvh w-dvw  bg-[url(../assets/test.jpg)] bg-no-repeat bg-cover bg-center">
                <form 
                    onSubmit={registerUser} 
                    className="block relative left-[33vw] top-[25vh] h-[50vh] w-[37vw] bg-[rgba(255, 255, 255, 0.15)] backdrop-blur-[9px] inset-shadow-[100vw_100vh_0_rgba(203,213,198,0.65)] rounded-3xl text-[rgba(24, 32, 49, 1)]">
                    
                    <h6 
                        className="block relative left-[5%] top-[8%] w-[90%] text-[2em] text-center font-bold">
                        Create an Account
                    </h6>
                    
                    <label 
                        className="block relative left-[5%] top-[10%] font-bold">
                            Username:
                

                        <input 
                            type="text" 
                            value={username} 
                            onChange={usernameUpdate} 
                            className="block relative w-[90%] border-1 border-[rgba(24, 32, 49, 1)] border-style-solid rounded-3xl pl-[1ch] pr-[1ch]" 
                            placeholder="Enter Username">    
                        </input>
                    </label>
            
                    <label 
                        className="block relative left-[5%] top-[10%] font-bold">
                        Password:
                        <input 
                            type="password" 
                            id="password" 
                            value={password} 
                            onChange={passwordUpdate} 
                            className="block w-[90%] border-1 border-[rgba(24, 32, 49, 1)] border-style-solid rounded-3xl pl-[1ch] pr-[1ch]" 
                            placeholder="Enter Password">
                        </input>
                    </label>

                    <label 
                        className="block relative left-[5%] top-[10%] font-bold">
                        Email:
                        <input 
                            type="text" 
                            id="email" 
                            value={email} 
                            onChange={emailUpdate} 
                            className="block w-[90%] border-1 border-[rgba(24, 32, 49, 1)] border-style-solid rounded-3xl pl-[1ch] pr-[1ch]" 
                            placeholder="Enter Email">
                        </input>
                        <label ref={testing} className={`${(validateFormNoRerender == true) ? `${testing.current.textStyle}` : `${testing.current.textStyle} ${testing.current.animationCSS}`} inline-block w-[90%] pl-[1ch]`} onSubmit={(e)=>{testing.current.animationCSS=""; testing.current.textStyle="text-blue-200"}}>{(errorMessage == "") ? "": errorMessage}</label>
                    </label>

                    <button 
                        className="block relative left-[5%] top-[15%] w-[90%] h-[7.5%] bg-[#644F92] font-bold rounded-3xl"
                        type="button"
                        onClick={registerUser}
                        >
                         Submit   
                    </button> 


                    <label 
                        onClick={moveToLoginPage} 
                        className="block relative left-[5%] top-[15%] w-fit font-bold hover:text-blue-500">
                        Already Have an Account?
                    </label>
                    
                
                </form>
            </div>
        </>
            
        );
    }
export default RegistrationPage;