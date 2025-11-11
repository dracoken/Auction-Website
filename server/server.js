const express = require("express");
const path = require("path");
//const prisma = require("./prismaSingleton");
//const { PrismaClient } = require('@prisma/client')

const app = express();
const port = 3000; //port 8080 is the original port number that the default vite dependency is configured to use. (vite created the basic depencys for the react app)
const cors = require("cors"); //cors allows us to accept requsts from our frount end
const corsOptions = {
    origin: ["http://localhost:3001/"]  //port 3001 is the port that vite servers have been configured to run on. (vite created the basic react app for us)
}
//const prisma = new PrismaClient()

app.use(express.static(path.join(__dirname, 'api')));
app.use(cors(corsOptions));
app.use(express.json({limit: '150mb'}));
app.use(express.urlencoded({ extended: false, limit: '150mb' }));


const exampleRouter = require("./api/exampleAPI");  //all api calls will have to be imported here. the require grabs the export router object, and sets its value here
const registerRouter = require("./api/registerUser");
const loginRouter = require("./api/loginUser");
const newListing = require("./api/newListing");
const closedListing = require("./api/closeListing");
const initalHomeListings = require("./api/mostRecent30Listings");
const clampPictureSize = require("./api/clampPictureSize");
const grabListing = require("./api/grabListing");
const placeBid = require("./api/placeBid");
const testImg = require("./api/grabListingImg");
app.use("/exampleAPI", exampleRouter); //this defines the routepath to your api.  //expressObject.use("/apiRoutePath",routerObject);
app.use("/registerUser",registerRouter);
app.use("/loginUser",loginRouter);
app.use("/newListing",newListing);
app.use("/closeListing",closedListing);
app.use("/initalHomeListings",initalHomeListings);
app.use("/grabListing",grabListing);
app.use("/placeBid",placeBid);
app.use("/test",clampPictureSize);
app.use("/testImg",testImg);

// app.post("/uploadPicture",express.json({ limit: '50mb' }) ,async (req,res) =>
// {
//     console.log(test);
//     console.log(req.body);
// });
app.listen(port, () =>
    {
        console.log(`server is listening on port: ${port}`);
    })