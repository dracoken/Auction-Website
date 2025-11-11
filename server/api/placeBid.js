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
        const listing = await prisma.listing.findUnique({
            where:
            {
                listingID:data.data.listingID,
            },
        });

        console.log(listing);
        if(data.data.bidValue > listing.currentBid)
        {
            const newBid = await prisma.listing.update({
                    where:
                    {
                        listingID:data.data.listingID,
                    },
                    data:
                    {
                        currentBid:Number(data.data.bidValue),
                    }
            })
            res.json({success:true});
            console.log(newBid);
        }
        // const listingData = await prisma.bid.create({
        //     data:
        //     {
        //         bidderID: data.data.bidderID, 
        //         listingID:data.data.listingID,
        //         value:data.data.bidValue,
        //     }
        // })
        // res.json({sucess:true,listingData:listingData});
    
    }
    catch(e)
    {
        console.log(e);
        res.json({sucess:false});
    }
});

module.exports = router;