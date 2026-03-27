import React from "react";
import { useState } from "react";



function Child(props) {
 let{id , name , price , onsale , count }=props.products

  return (
   <>
     <div className="col-lg-4">
    <div className=" mb-4 shadow p-3"> 
   <h2> product :{name}</h2>
    <h2> product price:{price}</h2>
  
    </div>
   </div>
 
 </>
)
}

export default Child;
