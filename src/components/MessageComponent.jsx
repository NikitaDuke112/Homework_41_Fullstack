import { use } from "react";

const MessageComponent = (props) => {
    const message = use(props.message); 

    return (
        <>
        <h1>{message}</h1>
        </>
    );
}

export default MessageComponent;