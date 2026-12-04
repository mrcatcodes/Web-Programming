import { useState } from "react";

function Demo() 
{
    const [name, setName] =  useState("KnowIT")

    const Change = ()=>{
        //setName ("CDAC");   
    console.log(name)
    }

    const OnTextChange = (args)=>{
        // debugger;
        setName(args.target.value)
    }

    return (<>
                <input type="text" value={name} onChange={OnTextChange}/>
                <button onClick={Change}>Click Me</button>
            </>);
}

export default Demo;