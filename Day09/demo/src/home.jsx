import { useEffect, useState } from "react";
import axios from "axios";

function Home() 
{
    const [emps, setEmps] = useState([]);
    const [emp, setEmp] = useState({No : 0, Name : ""})
 
     useEffect(()=>{
        axios.get("http://localhost:5173/emps.json").then((reply)=>{
            setEmps(reply.data);
        })}, []);

    const Select = (e)=>{
        console.log(e);
        setEmp(e);
    }

    const OnTextChange = (args)=>{
        var copyOfEmp = {...emp};
        copyOfEmp[args.target.name] = args.target.value;

        //console.log(args.target.name)
        // console.log(args.target.value);

        // if(args.target.name == "No")
        // {
        //     copyOfEmp["No"] = args.target.value;
        // }
        // else if(args.target.name =="Name")
        // {
        //     copyOfEmp["Name"] = args.target.value;
        // }

        // if(args.target.name == "No")
        // {
        //     copyOfEmp.No = args.target.value;
        // }
        // else if(args.target.name =="Name")
        // {
        //     copyOfEmp.Name = args.target.value;
        // }

        setEmp(copyOfEmp);
    }

    const OnUpdate = ()=>{

        var copyOfEmps = [...emps];

        for(let i=0;i<copyOfEmps.length;i++)
        {
            if(copyOfEmps[i].No == emp.No)
            {
                copyOfEmps[i].Name = emp.Name
            }
        }

        setEmps(copyOfEmps);
        setEmp({No : 0, Name : ""});

        debugger;
    }

    const Delete = (e)=>{
        var copyEmps = [...emps];
        var array =  copyEmps.filter((employee)=>{ return (employee.No != e.No) })
        setEmps(array);
    }

    const OnAdd = ()=>{
        var copyOfEmp = {...emp};
        var copyOfEmps = [...emps];
        
        copyOfEmps.push(copyOfEmp);

        setEmps(copyOfEmps);
        setEmp({No : 0, Name : ""})
    }


    return (<>
                <h1>Welcome All</h1>
                <table>
                    <tbody>
                        <tr>
                            <td>No</td>
                            <td>
                                <input type="text" value={emp.No}
                                 name="No" onChange={OnTextChange}/>
                            </td>
                        </tr>

                         <tr>
                            <td>Name</td>
                            <td>
                                <input type="text" value={emp.Name} name="Name"
                                onChange={OnTextChange}/>
                            </td>
                        </tr>
                        <tr>
                            <td colSpan={2}>
                                <button onClick={OnAdd}>Add</button>
                                <button onClick={OnUpdate}>Update</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
                <hr></hr>
                {
                    emps.map((e)=>{
                        return <div key={e.No} style={{backgroundColor: "cadetblue"}}>
                                    <h1>{e.No} | {e.Name}</h1>
                                    <button onClick={()=>{Select(e)}}>Select</button>
                                    <button onClick={()=>{Delete(e)}}>Remove</button>
                                </div>
                    })
                }
            </>);
}

export default Home;