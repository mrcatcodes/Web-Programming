import DataContext from "./DataContext";
import Child from "./Child";
import { useState } from "react";

function Parent() {
   const [name, setName] =  useState("XYZ")
    return (
            <DataContext.Provider  value={name}>
                <h1>Parent</h1>
                <button onClick={()=>{setName("pqr")}}>Click Me</button>
                <Child></Child>
            </DataContext.Provider>);
}

export default Parent;