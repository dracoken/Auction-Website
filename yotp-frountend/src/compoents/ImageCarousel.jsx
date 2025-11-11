import ReactDom from "react-dom";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { data, Link, useNavigate } from "react-router-dom";
import PropTypes from "prop-types";
import ImageDot from "./ImageDot";
const ImageCarousel = (props) =>
{
    const [imgs, setImgs] = useState([]);
    const navigate = useNavigate();
    const swapImage = props.swapNextImage;
    const imgIndex = props.indexvalue; //likely can remove this
    let imageDots = [];
    for(let i = 0; i< props.numberOfImageDots; i++)
    {
        imageDots.push([i]);
    }

    let intervalRef = useRef(null);
    //var ImageInFocus
    // const grabImgs = useMemo(() => {
    //     console.log("props.img in child compoent = " + props.indexvalue);


    // const()

    //     //console.log(props.img);
    //     // setImgs(props.img);
    //     //const imagePathsArray = JSON.parse(props.img);
    //     // const imagePathsArray = JSON.parse(props.imgs);

    //     // const aysncGenerateImages = async (pathArray) => {
    //     // const imgURLs = [];
    //     // const fetchBinaryData = new Promise(async (res, rej) => {
    //     //     pathArray.forEach(async (element) => {
    //     //     const binaryDataRequest = await fetch("/api/testImg", {
    //     //         method: "POST",
    //     //         headers: {
    //     //         "content-type": "application/json",
    //     //         },
    //     //         body: JSON.stringify({
    //     //         path: element,
    //     //         }),
    //     //     });
    //     //     binaryDataRequest.text().then((blobData) => {
    //     //         const byteCharacters = atob(blobData.split(",")[1]); //Decoded the Base64 data from a string into byte data. Returns an byte array of the picture. (Done to seperate the byte data from the MIME info of the file, so that we can grab the size of the blob's byte array)
    //     //         const byteNumbers = new Uint8Array(byteCharacters.length); //Creates a empty Byte array of the exact size of the image file sent
    //     //         for (let i = 0; i < byteCharacters.length; i++) //Populates the Byte array of the new Blob image we are creating, with the contents on the image received from the fetch request
    //     //         {
    //     //         byteNumbers[i] = byteCharacters.charCodeAt(i);
    //     //         }

    //     //         const convertedIMGStringToBlob = new Blob([byteNumbers], {
    //     //         type: "image/jpeg",
    //     //         }); //create the blob object for the image on the client side, and redefine the MIME info
    //     //         const dataURL = URL.createObjectURL(convertedIMGStringToBlob);
    //     //         const img = new Image();
    //     //         img.src = dataURL;
    //     //         imgURLs.push(dataURL);
    //     //         imgs.push(img);
    //     //     });
    //     //     });
    //     // });
    //     // const callToRetreiveImgBinary = await fetchBinaryData;
    //     // return imgURLs;
    //     // };

    //     // const generateBlob = aysncGenerateImages(imagePathsArray);
    // }, []);

    const handelSwapImage = () =>
    {
        props.swapNextImage(props.indexOfImageInFocus);
        // if(!intervalRef.current || intervalRef.current == null ||intervalRef.current == undefined)
        // {
            
        //     intervalRef.current = setInterval(()=>{
        //         props.swapNextImage(props.indexOfImageInFocus);
        //     },1500)
        // }
    }
    // const handelStopSwapImage = () =>
    // {
    //     if(intervalRef.current)
    //     {
    //         clearInterval(intervalRef.current);
    //         intervalRef.current = null;
    //     }
    // }

    let isImageVisableDynamicCSS = (props.isImageInFocus) ? `` : `hidden`;
    let claculateZLevel = (props.isImageInFocus) ? 0 : 1;
    
    const createImageDotHtmlElement = imageDots.flat().map((element) =>
    {
        return(<span key={element} className={`bg-red-100 ${isImageVisableDynamicCSS}`}>{(props.indexOfImageInFocus == element) ? "•" : "◦"}</span>);
        // return(<span key={element} className={`inline bg-red-100 ${isImageVisableDynamicCSS}`}>{<span><ImageDot filled={(props.indexOfImageInFocus == element) ? true : false}/></span>}</span>);

    });

    return (
    <>
      <div className="clumpedTogether">
            <img src={props.img.src} onClick={handelSwapImage} style={{"--visable" : props.isImageInFocus ? "display" : "hidden","--test" : claculateZLevel}} className={`${isImageVisableDynamicCSS}`}/>
            {/* <span className="absolute flex-row justify-center">{createImageDotHtmlElement}</span> */}
            {/* <span className="clumpedTest translate-y-[-100%]">{createImageDotHtmlElement}</span> */}
            <span className="clumpedImageDots">{createImageDotHtmlElement}</span>


      </div>
    </>
  );
}
ImageCarousel.PropTypes = {
    indexvalue: PropTypes.number,
    indexOfImageInFocus: PropTypes.number,

}
export default ImageCarousel;
