import react, {useEffect,useState,useRef} from "react";

const ImageDot = (props) =>{

    const filledDot =   <svg>
                            <circle r="2" cx="5" cy="5" fill="grey" opacity="0.8" stroke="currentcolor" className="inline-flex-row"></circle>
                        </svg>
    
    const hallowDot =   <svg>
                            <circle r="2" cx="5" cy="5" fill="black" stroke="currentcolor" className="inline-flex-row"></circle>
                        </svg>

    return(
    <>
        {(props.filled) ? filledDot : hallowDot}
    </>)
}

export default ImageDot;