const express = require("express");
const router = express.Router();  //creates your router object. Make sure to export this at the end of the file
const prisma = require("../prismaSingleton"); //SUPER IMPORTANT. IMPORT THE PRISMA CLIENT THIS WAY AND THE DEFAULT WAY YOU WOULD FIND ON THE INTERNET.
// const { PrismaClient } = require('@prisma/client')
// const prisma = new PrismaClient()

router.post("/", async (req,res) =>
{
    const data = req.body;
    try
    {
        const listingData = await prisma.listing.findUniqueOrThrow({
            where:
            {
                listingID:Number(data.data.listingID),
            }
        })
        res.json({sucess:true,listingData:listingData});
    
    }
    catch(e)
    {
        console.log(e);
        res.json({sucess:false});
    }
});

module.exports = router;