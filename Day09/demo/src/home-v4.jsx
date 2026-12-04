import { useEffect, useState } from "react";
// import progressbar from  './assets/progressbar.gif'
import axios from "axios";

function Home() 
{
    const [emps, setEmps] = useState([]);
 
    const [message, setMessage] = useState("");

     useEffect(()=>{
        setMessage("Pls Wait....");

        axios.get("http://localhost:5173/emps.json").then((reply)=>{
            setEmps(reply.data);
            setMessage();
        }).catch((err)=>{setMessage("Something went wrong")});
    }, []); //component did mount


    // useEffect(()=>{
    //     setMessage("Pls Wait....");
    //     //  setOpacity(1);
    //     var helper = new XMLHttpRequest();
    //     helper.onreadystatechange = ()=>{
    //         if(helper.readyState == 4 && helper.status == 200)
    //         {
    //             var empsFromServer = JSON.parse(helper.responseText);
    //             setEmps(empsFromServer);
    //             setMessage("");
    //             // setOpacity(0);
    //         }
    //     };
    //     helper.open("GET","http://localhost:5173/emps.json");
    //     helper.send();
    // }, []); //component did mount

    return (<>
                <h1>Welcome All</h1>

                <hr/>
                   <h2> {message}</h2>
                <hr/>
                
                {
                    emps.map((e)=>{
                        return <div key={e.No} style={{backgroundColor: "cadetblue"}}>
                                    <h1>{e.No} | {e.Name}</h1>
                                </div>
                    })
                }
            </>);
}

export default Home;