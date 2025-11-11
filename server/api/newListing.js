const express = require("express");
const router = express.Router();  
const prisma = require("../prismaSingleton");
const fs = require('fs');
const fsPromise = require('node:fs/promises');
const path = require('path');
const process = require('process');

// const { PrismaClient } = require('@prisma/client')
// const prisma = new PrismaClient();
//expressTest.use(express.json());
router.post("/" ,async (req,res) =>
{
    const data = req.body; //the data property of the req object is the name of the JSON that we sent over through the request 
    const sellerID = data.data.sellerID;
    const images = data.data.listingImages;
    const imagePaths = [];
    
    // const test2 = async (directoryPath,imagePaths,images)=>
    // {
    //     console.log("\ntest2");
    //     console.log(directoryPath);
    //     const test = new Promise((resolve,reject) =>
    //     {
    //             fsPromise.mkdir(directoryPath,{ recursive: true })
    //             .then(()=> 
    //             {
    //                 try
    //                 {
    //                     for(i = 0; i < imagePaths.length;i++)
    //                     {
    //                         //const filePath = path.join(directoryPath,`${imagePaths[i]}`);
    //                         fsPromise.writeFile(imagePaths[i],images[i].data,
    //                         {
    //                             recursive:false, //no need to encode here since data sent was already encoded
    //                         });
    //                     } 
    //                 }
    //                 catch(e)
    //                 {
    //                     throw new Error("Error in upload");
    //                 }
    //             }).catch((e)=>
    //             {
    //                 console.log("in here?");
    //                 resolve("error");
    //             }).then(() => {resolve("true")});
    //     })
    //     const val = await test;
    //     console.log(`val = ${val}`);
    //     return (val);
    // }

    try
    {        
        const newListing = await prisma.listing.create(
        {
            data:
            {
                sellerID:sellerID,
                listTitle:data.data.listingName,
                listDesc:data.data.listingDesc,
                currentBid:data.data.listingStartingBid,
            },
        });
        const directoryPath = path.join(__dirname,`records_images`,`${sellerID}`,`${newListing.listingID}`);

        for(i = 0; i < data.data.listingImages.length; i++)
        {
            const filePath = path.join(directoryPath,`${images[i].name}`);
            imagePaths.push(filePath);
            //imagePaths.push({index:i,pathValue:filePath});
        }


        if(fs.existsSync(directoryPath)) //checks for an edge case where the db gets reseted, and the records_images folder dosen't get removed when that db reset happens. (should never return true)
        {
            console.log("it exist");
            //console.log(directoryPath);
            fsPromise.rmdir(directoryPath) //removing all files in the listing folder
            .then(() =>
            {
                fsPromise.mkdir(directoryPath,{ recursive: true }) //adding all files in the listing folder after the removal was successful
                .then(()=> 
                {
                    for(i = 0; i < imagePaths.length;i++) //writing all images to listing folder (non blocking)
                    {
                        fsPromise.writeFile(imagePaths[i],images[i].data,{recursive:false});
                    } 
                });
            }); //removing any old image files in here
        }
        else
        {
            // console.log("it dosen't exist");
            // console.log(directoryPath);
            fsPromise.mkdir(directoryPath,{ recursive: true })
            .then(()=> 
            {
                try
                {
                    for(i = 0; i < imagePaths.length;i++)
                    {
                        //const filePath = path.join(directoryPath,`${imagePaths[i]}`);
                        fsPromise.writeFile(imagePaths[i],images[i].data,
                        {
                            recursive:false, //no need to encode here since data sent was already encoded
                        });
                    }
                }
                catch(e)
                {
                    throw new Error("Error in upload");
                }
            }).catch(e=>{
                console.log(newListing);
                res.status(403);
                res.json({success:"Error"});
            }).then(() =>
            {
                res.status(201);
                res.json({success:"true"});
            });
        }
        const updateListing = await prisma.listing.update(
            {
                where:
                {
                    listingID:newListing.listingID,
                },
                data:
                {
                    listImg:`${JSON.stringify(imagePaths)}`,
                },
            });
    }
    catch(error)
    {
        console.log("error");
        console.log(error);
        res.status(403);
        res.json({sucess:"ERROR"});
    }
});


module.exports = router;