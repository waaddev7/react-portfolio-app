import { useState } from "react";



function State() {
  let [num , setNum]= useState(0)
  let[x , setX]= useState(0)

  function changeNum(){
      setNum(10)
  }

  return (
    <>
   <h2>{num}</h2>
   <button className="btn btn-info" onClick={changeNum}></button>
    </>
  );
}

export default State;
