import { useEffect, useState } from "react";
import { testimonals } from "./Testimonals";

function Testimony(){
    var reviews=testimonals;
    var [i,setI]=useState(0);
    var [testimony,setTestimony]=useState(reviews[i]);
    function next(){
        i==3 ? setI(0) : setI(i+1);
    }
    function prev(){
        i==0 ? setI(3) : setI(i-1);
    }
    function random(){
        setI(Math.floor(Math.random() * (4)))
    }
    useEffect(()=>{
        setTestimony(reviews[i])
    },[i])
    return(
        <div className="reviewcomp">
            
            <div className="reviewcard">
                <div className="imgdiv"><img src={testimony.image} alt="" className=""/></div>
                <div><b className="fs-4">{testimony.name}</b><br />
                <b>{testimony.job}</b></div>
                <p>{testimony.text}</p>
                <div><button onClick={()=>{prev()}} className="navbtn"> {"<"} </button>
                <button onClick={()=>{next()}} className="navbtn">{">"}</button></div>
                <button onClick={()=>{random()}} className="btn btn-info">Surprise me</button>
            </div>
             
        </div>
    )
}
export default Testimony;