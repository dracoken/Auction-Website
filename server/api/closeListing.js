const express = require("express");
const router = express.Router();  //creates your router object. Make sure to export this at the end of the file
const prisma = require("../prismaSingleton"); //SUPER IMPORTANT. IMPORT THE PRISMA CLIENT THIS WAY AND THE DEFAULT WAY YOU WOULD FIND ON THE INTERNET.
// const { PrismaClient } = require('@prisma/client')
// const prisma = new PrismaClient()

router.patch("/", async (req,res) =>
{
    const data = req.body;
    //checks the db to listing is actually expired before updating the record's state. 
    // executeRaw allows us to escape prisma tradition query system, allowing us to write native db querys (In this case MYSQL querys).
    const updateState = await prisma.$executeRaw
        `UPDATE Listing
        SET closedListing = true
        Where listingID = ${data.listID} AND cast((listCreationTimestamp-now()) as decimal(65,0)) <= 0;`;

    console.log(updateState);
    if(updateState == 0)
    {
        res.status(400);
        res.json({message:"record dosen't exist or listing isn't expired"})
    }
    else
    {
        res.status(200,"listing is closed now");
        res.json({message:"record updated, listing closed"});
    }
});

module.exports = router;