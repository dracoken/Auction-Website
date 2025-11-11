const express = require("express");
const router = express.Router();  //creates your router object. Make sure to export this at the end of the file
const prisma = require("../prismaSingleton"); //imports the singleton prisma client
const fs = require('node:fs/promises');


router.post("/", async (req,res) => //handles user creation
{
    const data = req.body;
    
    try 
    {
        const createUser = await prisma.user.create({
            data:
            {
                username:data.username,
                password:data.password,
                email:data.email,
            }
        });
        console.log(createUser);
        /*  
        *   status code 200 is a standard http response code for when input/promise was accepted by the server
        *   and the server processed the information sucessfully
        */
        //console.log("sec");
        //const userFolder = join(__dirname,)
        //fs.mkdir(`./api/records_images`, `${createUser.userID}`)

        //const projectFolder = join(__dirname, 'test', 'project');
        const dirCreation = await fs.mkdir(`./api/records_images/${createUser.userID}`, { recursive: false }); //creating directory for the user to eventually add their own listings
        res.status(200).json({ state: "success", message: "User created successfully" });
    }
    catch (error)
    {
        /*
        *   status code 403 is a standard http response code for when input/promise was accpeted by the server
        *   however the server refuses to process the data. IE user trying to create a dup record when the record needs to be unique
        *   or if the user dosen't have the permissions to do this request
        */
        //console.error("Error creating user:", error);
        if (error.code === "P2002") { // Prisma error for duplicate fields
            res.json({ state: "fail", message: "Username or Email already exists." },403); //setting status code of the response promise to 403
        } else {
            res.json({ state: "fail", message: error.message || "An internal server error occurred." },500);
        } 
    }
});

//this line below is required to be at the end of all api files.
module.exports = router; //exports are router objects, and is used within the server.js to define the api's route path