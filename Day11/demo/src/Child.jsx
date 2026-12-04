import GrandChild from "./GrandChild";

function Child() {
    return (<>
                <h1>Child</h1>
                <GrandChild></GrandChild>
            </>);
}

export default Child;