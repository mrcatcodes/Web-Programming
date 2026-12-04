import { useState } from "react";

function Home() 
{

    const [name, setName] =   useState("Know-IT")

    const Change = ()=>{
        setName("CDAC");
    }

    console.log(" -as if render is getting called")
    return (<>
                <h1>Welcome to {name}</h1>
                <button onClick={Change}>Click Me</button>
            </>);
}

export default Home;