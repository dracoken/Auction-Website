const express = require("express");
const router = express.Router();
const prisma = require("../prismaSingleton");
//const { PrismaClient } = require('@prisma/client')
//const prisma = new PrismaClient();

router.post("/",async (req,res) =>
{
    const data = req.body;
    //console.log(data);
    try
    {
        const loginAttempt = await prisma.user.findUniqueOrThrow({
            select:  //this setup grabs only the username from the user's record, rather than returning all fields in the user record
            {
                userID:true,
            },
            where:
            {
                username:data.username,
                password:data.password,
            },
        });
        //console.log(loginAttempt.username);
        res.status(200);
        res.json({signIn:true,userID:loginAttempt.userID});  //looks like we have to send something back in order to grab the status code headers
    }
    catch(error)
    {
        res.status(403);
        res.json({signIn:false});
    }
});

module.exports = router;
