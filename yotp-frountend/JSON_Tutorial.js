/*
    JSON stands for Javascript object notation,
    
    JSON is used in programing to convert objects into a string, to send that data over to a endpoint api or client,
    and then reconstruct that object, to be used. With some extra planning you can also use json to convert and send functions as well.
    Their are two other very nice features about json. You can use it to send objects across different programing languages, and
    its very lightweight on the server size, since we are only sending strings across the network. 

    Important thing to know is that under the hood the json object itself is a key value array, much like a dictonary.
    Before sending out the JSON object you will have to convert the object into a string using the JSON.stringify() function, 
    so the important to know is to ensure that all keyvalue pairs can be converted into a string, else errors or data lost may occur.

    When receiving a json object, before it becomes useful you will have to parse the string received, back into a json object
    by using the JSON.parse() function. After that you can access the object's data

*/
const varible = 10;

//example of a JSON Object
let exampleJSON = {keyName: "value",varibleExample:varible};
console.log(exampleJSON);

//To grab a value from json, you need to specify the path where it's key exist within that JSON
console.log(exampleJSON.keyName); //this returns "value"
console.log(exampleJSON.varibleExample) //this will return 10

//JSON object can also nest other json objects within them
var exampleJSON2 = {test:"hello world",
    nestedJSON: {
        data:varible,
    }
}
//console.log(exampleJSON2);  //printing out the entire json object

//example of accessing nested json data
console.log(exampleJSON2.nestedJSON.data) //this returns 10

const stringifyExample = JSON.stringify(exampleJSON); //converts the json object into a string, so that it can be sent.
//console.log(stringifyExample);
console.log(stringifyExample.keyName) //this will return null since there's no attribute/property call keyName attach to a string object

//Converting a json string back into a JSON object. Do this first after receiving a json string
const parseExample = JSON.parse(stringifyExample) //if the string wasn't in JSON format, then this function will error out 
//console.log(parseExample) //printing out the entire parse json
console.log(parseExample.keyName) //returns "value" 