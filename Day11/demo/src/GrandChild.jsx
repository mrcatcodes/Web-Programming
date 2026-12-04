import { useContext } from "react";
import DataContext from "./DataContext";

function GrandChild() 
{
    debugger;
    var dataFromParent =  useContext(DataContext)
    return (<>
                <h1>GrandChild</h1>
                <h2>Data received from Parent is : {dataFromParent}</h2>
            </>);
}

export default GrandChild;