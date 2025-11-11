/*
    Basics to know of the javascript Language

    -   javascript is a scripting language that reads top down. More specifically JS is a interpreted langauge
        evaling things at runtime rather than at complie time. (if a job ever asks for thar knoweledge)

    -   Javascript works using OOP methodogly for all functions and objects.

    -   Javascript is a dynamicly typed lanague like python. However JS is a bit less strongly type than python 
        (rules on what value types get evaluted at run time are a little more flexiabilty/loosely defined)

    -   JS is a single threaded language. JS gets around the blocking issues that come with asycrous programing, 
        by adding in a couple dedicated queues within its event loop to determine when those function calls are placed
        (More on this process will be discussed within the asycrous section)

    -   don't technically need the ; add the end of a line. runtime takes care of it, but i perfer to do it anyways for my eyes
*/

/*
    Variables - 3 ways to do this

    - var varibles are function scoped which in Java terms bascially means that their scope is global. 
        -> var varibles are hoisted. Which is a werid quick of JS that lets call to these varibles
           before they been defined and it returns null, instead of throwing a runtime error saying that they haven't been initalized.
           After they been define, when calling them, they return the excepted value after they've been defined.
        -> You don't have to assign them a value when declaring them.
        -> They can be redeclared
        -> They can be reassigned
        -> And they can be binded using the keyword "this"

    - let varibles are block scoped.
        -> let varibles are not hoisted.
            ->  Weird quick When you call these varibles before they been defined, within a script html element 
                it will throw a runtime error. 
                -> error thrown is "ReferenceError: Cannot access 'x' before initialization".
            -> Outside of a script html element, the JS code will return undefined when its ran.
        -> let varibles can't be redeclared
        -> let varibles must be declared before use.
        -> let varibles can't be binded to the "this" keyword

    - const varible are block scoped. 
        -> const keyword is a little bit missleading. It dosen't define a constant value to a varible, 
           rather it defines a constance reference to a value. Down below is what you can and can't do with a const varible.
                -> const varibles - You CAN'T:
                    Reassign a constant value
                    Reassign a constant array
                    Reassign a constant object
                    
                -> const varibles - You CAN:
                    Change the elements of constant array
                    Change the properties of constant object
        -> const varibles need to have a value when declaring
        -> const varibles are not hoisted.
        -> const varibles can't be binded to the "this" keyword
*/
var varName = "value";
let letName = "needs a values when declaring";
const constName = "also needs a value when decalring";

/*
    Loops in JS work the same as they do in java
*/
for(const i = 0; i < 10; i++)
{
    //code
}
while(varName != "va")
{
    //code here
}
//ect ect

/*
    Attributes in JS

    Attributes are a little werid because js can interact with the browser's DOM (Document object model) aka the html file.
    but breaking it down to the bare basics. All objects have a key value array attach to them, which make of their properties.
    These are call called attributes. Objects can have predefined attributes that you can assign values to, 
    you can also create new attributes to attach to an Object.
    
    //you can assign attributes to an object by
    varName.attributeName = value; //if the attribute did not exist beforehand, then a new attribute is created and assigned to the object.

    //you can access attributes like this
    var.attributeName //if you access an element which dosen't exist then "undefined" will be returned

    //you can also nest attributes in each other, like how JSON works. refer to the JSON tutorial file for examples

    DOM elements can work slightly differently, because HTML has preset attributes that it will recognize.
    The werid thing about html is that if it errors out, then the HTML will pretend that, that attribute dosen't exist. 
    So for example if we assign a custom property to an DOM object and inscert into the html. the property will be their but the html
    will do nothing with it, and pretend as if it dosen't exist. 
    THE WAY TO GET AROUND THIS IS TO TELL THE HTML ELEMENT IN THE HTML FILE, THAT THERE EXISTS A CUSTOM ELEMENT, 
    THAT WE'LL EVENTUALLY INILITALIZE. Only after this, will the html recognize the custom attribute that we assigned.
    more on this can be found in the HTML tutorial.
*/

/*
    JS Interacting with HTML/DOM (IMPORTANT NOTE: IF YOU'RE PROJECT IS USING REACT, THEN YOU CAN'T INSERT HTML ELEMENTS INTO THE DOM THE SAME WAY AS YOU WOULD NORMALLY DO IN JS)
*/

/*
    Functions - 2 ways to do this. Calling the function works the same way as it dose in java

    - anonymous functions (lamba functions are included here))
        -> functions which don't have a name. instead the function is assigned to a varible, and called through that
    - regular functions

    Functions are also objects in JS. Werid right

    Whenever these functions are called they get put onto JS's callstack queue and then they pop from it.
    More details on how this works will discussed in the aysnc section
*/

//Anonymous Functions examples
const anonymousFunction1 = function() //one way to write an Anonymous function
{
    //code here
}

//shorter way of writing an Anonymous function using an arrow function
const anonymousFunction2 = (() => //prameters can be thrown here in the empty () no need to add a type though
{
    //code here
});

//lamda function example (a Anonymous function with 1 or more pramaeters)
let anonymousFunction3 = ((pramName) =>{  //pram type is determined at runtime, functions can also be used as a pram.
    //code here
});

//regular function
function functionName (pramsHere) //returns can also be used in all functions aynomous or not, the same way that java dose.
{
    //code here
}

/*
    Async functions in JS

    Highly recummend looking at this youtube video, its awesome and she explains it so well.
    https://www.youtube.com/watch?v=eiC58R16hb8

    If you don't want to watch the video, heres a break down of how JS works. JS has 5 sections to it
    1) Call stack - where all operations and function call go, to performed/executed code.
            ->  Whenever the call stack is empty, the event loop checks if the mircotask queue is empty. 
                If the microtask queue isn't empty, the event loop pulls the first mircotask into the call stack. 
            ->  If the mircotask queue is empty, the eventloop checks to see if the task queue is empty. 
                if the task queue isn't empty. The eventloop puts the first task from the task queue into the call stack. 
                    then the event loop will check the mircotask queue again TILL THE MIRCO TASK QUEUE IS EMPTY, 
                    before the next time the eventloop checks if the task queue is empty. EVEN IF THE TASK QUEUE IS STILL FULL.
            ->  ENSURE THAT INFINATE/LARGE PROMISE BUBBLING DOSEN'T OCCUR. TO PREVENT THE SCRIPT FROM GETTING INTO DEADLOCK,
                DUE TO EVENTLOOP BEING UNABLE TO PULL THE NEXT TASK IN THE TASK QUEUE BC THE MICROTASK QUEUE IS NEVER EMPTY.

    2) Web api - native api and functions that the browser supports, that allows us to do helpful things like, 
       for instance perform a http request to grab resources from another server
       or reading/writing to the local/session storage (check the browser support because they can be a bit finicky on whats supported).
       Typically most web api are promise based thus sent to the mircotask queue, but there are some that sent to the Task queue instead.

    3) Task queue - Typically this is where callback functions go, where they wait to have their functions executes by the call stack

    4) Mircotask queue - this is also know as the promise queue, micro tasks and promises are put here.

    5) Event loop - grabs the next available task from either the mircotask queue or the task queue whenever the call stack is empty.
        -> Priotity goes. 
            Mirco tasks then Task queue. MICROTASKS ALWAYS GET PUT ONTO THE CALL STACK BEFORE


    Coding examples

    queueMicrotask(() => {
        code to run in the microtask here
    });
*/
