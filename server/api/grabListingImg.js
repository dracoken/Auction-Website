const express = require("express");
const router = express.Router();
const prisma = require("../prismaSingleton");
// const fs = require('fs');
const fsPromise = require('node:fs/promises');
// const path = require('path');
// const { PrismaClient } = require('@prisma/client')
// const prisma = new PrismaClient();



router.post("/",async (req,res) =>
{
    console.log("in here");

    const data = req.body;
    // console.log(data);
    try
    {
        fsPromise.readFile(data.path,{encoding:"utf-8"}).then((fileData) =>
        {
            res.send(fileData);
        });
    }
    catch(e)
    {
        console.log("error");
        console.log(e);
        res.json({test:"wa"},401);
    }
});

module.exports = router;