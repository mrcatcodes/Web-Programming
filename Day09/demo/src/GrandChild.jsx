function GrandChild(props) {

    console.log("GrandChild getting rendered...")
    return (<>
                <h1>This is GrandChild</h1>
                <h2>Data received from Child is : {props.company}, {props.address}</h2>
            </>);
}

export default GrandChild;