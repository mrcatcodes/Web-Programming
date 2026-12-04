import { useState } from "react";
import Child from "./Child";

function Parent() {

    const [address, setAddress] =  useState("Pune")

    const Change = ()=>{
        debugger;
        setAddress("Mumbai");
    }
    console.log("Parent getting rendered...")
    return (<>
                <h1>This is Parent</h1>
                <button onClick={Change}>Change Address</button>
                <hr></hr>
                <Child companyName="KnowIT" address={address} 
                        ChangeFromParent={Change} />
            </>);
}

export default Parent;