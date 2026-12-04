import axios from "axios";
import { useEffect, useState } from "react";

function Dashboard() 
{
    const [emps, setEmps] =  useState([]);
    const [emp, setEmp] = useState({No : 0, Name: "", Address: ""});

    var url  = `http://127.0.0.1:9999/emps`;

    const getData = ()=>{
         axios.get(url).then(result=>{
            // console.log(result.data);
            setEmps(result.data);
        }).catch((err)=>{
            console.log(err);
        })
    }
    useEffect(()=>{
       getData();
    }, []);

    const Remove = (No)=>{
        axios.delete(url + '/' + No).then((result)=>{
            console.log(result.data.affectedRows);
            if(result.data.affectedRows> 0)
            {
                getData();
            }
        }).catch((error)=>{
            console.log(error);
        })
    }

    const OnTextChange = (args)=>{
        var copyOfEmp = {...emp};
        copyOfEmp[args.target.name] = args.target.value;
        setEmp(copyOfEmp);
    }

    const Add = ()=>{
        axios.post(url,emp).then((result)=>{
            console.log(result.data.affectedRows);
            if(result.data.affectedRows>0)
            {
                getData();
                setEmp({No : 0, Name: "", Address: ""});
            }
        }).catch((error)=>{console.log(error)});
    }


     const Update = ()=>{
        axios.put(url + "/" + emp.No,emp).then((result)=>{
            console.log(result.data.affectedRows);
            if(result.data.affectedRows>0)
            {
                getData();
                setEmp({No : 0, Name: "", Address: ""});
            }
        }).catch((error)=>{console.log(error)});
    }

    return (<>
            <h1>Dashboard</h1>
            <hr></hr>
            {/* <label>No</label>
            <input type="text" name="No" onChange={OnTextChange}/> */}

             <label>Name</label>
            <input type="text" name="Name" onChange={OnTextChange} value={emp.Name}/>
                <hr />
             <label>Address</label>
            <input type="text" name="Address" onChange={OnTextChange} value={emp.Address}/>
                <hr />
            <button onClick={Add}>Add Record</button> {" | "}
             <button onClick={Update}>Update Record</button>

            <hr></hr>
                {
                    emps.map((e)=>{
                        return <div key={e.No}>
                                    <h1>{e.No} | {e.Name} | {e.Address}</h1>
                                    <button onClick={()=>{
                                        Remove(e.No)
                                    }}>Delete</button>

                                    <button onClick={()=>{
                                        setEmp(e);
                                    }}>Edit</button>
                                </div>
                    })
                }
            </>);
}

export default Dashboard;