const express = require("express");
const router = express.Router();
const { spawn } = require('child_process'); //this dependency creates child processes and is being use to call python scripts

const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient();

router.get("/", (req,res) =>{

    const pythonTest = spawn('python', ['./api/python_api/test.py']);
    
    pythonTest.stdout.on('data', (data) =>
    {
        console.log(`stdout: ${data}`);
    });

    pythonTest.stderr.on('data', (data) =>
    {
        console.error(`stderr: ${data}`);
    })

    pythonTest.on('close', (data) =>
    {
        console.log(`child process exited with code ${data}`);
    });
});

module.exports = router;


