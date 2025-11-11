const express = require("express");
const router = express.Router();  //creates your router object. Make sure to export this at the end of the file
const prisma = require("../prismaSingleton"); //SUPER IMPORTANT. IMPORT THE PRISMA CLIENT THIS WAY AND THE DEFAULT WAY YOU WOULD FIND ON THE INTERNET.
//the reason why we need to import this way is because i created a singleton file to handle the prisma client . 
// The singleton file it created to prevent going over the client limit, else as we add more and more api calls 
// we would have eventually ate all of our server's resources and DOS ourselves


/*
    SUPER IMPORTANT - Tutorial on REST/CRUD based API calls on the backend - for this developement

    IMPORTANT NOTE: CRUD is slightly different than REST but they are basically the same.
    REST are calls to a server to do a CRUD operation on the DataBase.
    While CRUD actually performs those the operations on the DataBase to modify or read from it.

    There are two different kinds of setup to know when performing REST architecture promise/fetch based operations.
    There's the frontend version setup and the backend version setup. This tutorial will go over the backend.
    The frontend tutorial can be found in the src/pages/ExamplePage.jsx file

    Important thing to know is that all fetches are promises, and promises are asycn calls to different URLs or API/endpoints
    that grab information or request to create new information, and then process that information to send back to the front end.

    REST calls functions (using the router object, otherwise its the same thing but you would use the express object in its place)
    router.get("/",callbackfunctio =>{}); //get grabs info from the server (no variables can be pass through without exposing to the client)
    router.post("/",callbackfunctio =>{});  //post grabs info from the server or can create a record in the server (can pass variables w/o exposing to the client)
    router.put("/",callbackfunctio =>{}); //completly updates a record in the server, if record isn't found it creates a new record in the DB
    router.delete("/",callbackfunctio =>{}); //deleates a record in the server
    router.patch("/",callbackfunctio =>{}); //partially updates a record in the server

    all rest calls should have a req and res pram in their call back function. 
    These are your promise objects, which handle retreiving info from the request, and sending info back to the location that made the request
        res = response/resolution of promise. aka your output
        req = request, is the information from the promise thats being sent to this endpoint/API. aka your input
    req will contain all the information on what the request provides to you.
    to grab variables use req.prams or req.body which is typically send as a key value array, which may also contain json
    
    res will contain all the information you want to send back to the responder to resolve the promise/fetch for whereever it was called from
    res.json() or res.send() acts like a return statement for a function. One thing to note is that you can have multiple sends if you have the right setup.
    but for all purposes of this project you should typically only see this once per api call. 
*/

/*
    route path is set to '/' here because within the server.js file
    we define the path to this api call in the server.js, to go to this address

    If you define anything else other than '/' for the route path, 
    then to call the api you would have to append that in your api call's path. 
*/
router.get("/",(req,res) =>  //use different REST handling here. for post request it would be router.post("/routePath", call back function)
{
    res.json({data:"test that route"});
});

router.post("/", async (req,res) => //this example handles user creation  
{
    const data = req.body;
    try  //throws error if dup is found
    {
        //Performing a CRUD operation to modify or read from the Database. 
        //There are 4 operations in CRUD - Create, Read, Update, Deleate (read in prisma will be find, find unique, or find many)
        const createUser = await prisma.user.create({  //prismaClientObject.tableYourModifyingOrAccessing.crudOperation({}) more can be found on the prisma website
            data: //defining what feilds are we're using in order to create a record in the specified table (bare minimun that need to be here are the required feilds that can't be nullable)
            {
                username:data.username,
                password:data.password,
                email:data.email,
            }
        });
        //console.log(createUser);  //the query we send to our data base via prisma, when it resolves will return a json the record(s)

        /*  
        *   status code 200 is a standard http response code for when input/promise was accepted by the server
        *   and the server processed the information sucessfully
        */
       //console.log("sec");
        res.status(200,"secessfully created user in db");
    }
    catch
    {
        /*
        *   status code 403 is a standard http response code for when input/promise was accpeted by the server
        *   however the server refuses to process the data. IE user trying to create a dup record when the record needs to be unique
        *   or if the user dosen't have the permissions to do this request
        */
        //console.log("error");
        res.status(403, "Error: User name taken"); //setting status code of the response promise to 403
    }
});

//this line below is required to be at the end of all api files.
module.exports = router; //exports our router object, and is used within the server.js to define the api's route path