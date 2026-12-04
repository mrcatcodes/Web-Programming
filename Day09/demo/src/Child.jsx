import GrandChild from "./GrandChild";

function Child(props) {

    // const ChangeAddress = ()=>{
    //         // props.address = "Chennai";    //This is not allowed!
    //         props.ChangeFromParent();
    // }

    console.log("Child getting rendered...")
    return (<>
                <h1>This is Child</h1>
                <h2>This Child received data from parent : {props.companyName}, {props.address}</h2>
                {/* <button onClick={ChangeAddress}>Change Address as Child</button>
                 */}
                 <button onClick={props.ChangeFromParent}>Change Address as Child</button>
                <hr></hr>
                <GrandChild company={props.companyName} address= {props.address}/>
            </>);
}

export default Child;