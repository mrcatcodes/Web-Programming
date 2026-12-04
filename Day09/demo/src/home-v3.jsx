import { useEffect, useState } from "react";

function Home() 
{

    const [name, setName] = useState("rohit");
    const [address, setAddress] = useState("pune");


    useEffect(()=>{
        console.log(" - as if component did mount is called.")
    },[])

    useEffect(()=>{
        console.log(" - as if component did update is called because name changed")
    },[name])

     useEffect(()=>{
        console.log(" - as if component did update is called because address changed")
    },[address])

     useEffect(()=>{
        console.log(" - as if component did update is called because name / address changed")
    },[name, address])

    const Change1 = ()=>{
        setName("Mohit")
    }

     const Change2 = ()=>{
        setAddress("Mumbai")
    }

    console.log(" -as if render is getting called")
    return (<>
                <h1>Name : {name}</h1>
                <h2>Address : {address}</h2>
                <button onClick={Change1}>Click Me 1 To Change Name</button>
                <button onClick={Change2}>Click Me 2 To Change Address</button>
            </>);
}

export default Home;