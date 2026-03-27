import React from "react";
import Child from "../Child/Child";
 import { useState } from "react";


function Parent() {
  let [allproduct , setAllproduct]= useState([
    
    { code :"1",name:"iphon", price:"2000" ,onSale:"true"}
   , { code :"2",name:"iphon", price:"2000" ,onSale:"true"}
    ,{ code :"3",name:"iphon", price:"2000" ,onSale:"true"}
   , { code :"4",name:"iphon", price:"2000" ,onSale:"true"}
    ,{ code :"5",name:"iphon", price:"2000" ,onSale:"true"}
    ,{ code :"6",name:"iphon", price:"2000" ,onSale:"true"}]
  )
  // let[age , setAge]= useState(30)

 

  return  (
    <div className="row"> 

       {
        allproduct.map((products)=>   <Child  products={products} />)
       }
   
    
    
      </div>
    
)
}

export default Parent;
