const express = require("express");
const router = express.Router();
const prisma = require("../prismaSingleton");
// const { PrismaClient } = require('@prisma/client')
// const prisma = new PrismaClient();

router.get("/", async (req,res) =>  //grabs the top 30 most recent listings
{
    //come back here to clean up what portions of the record gets returned here. to prevent sharing to much data to the client
    try
    {
        const listing30 = await prisma.$queryRaw `
        Select *, CAST(listCreationTimestamp as decimal(65,0)) as decTimeStamp
        FROM Listing
        Where closedListing = "open"
        ORDER By decTimeStamp DESC
        Limit 30;
        `;

        res.status(200);
        res.json({listing30}); //if nothing is found it will return undefine
    }
    catch
    {
        res.status(403,"there are no listings in the database");
        
    }
});

module.exports = router;