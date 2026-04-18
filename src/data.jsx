import React, {useState} from "react";

function DemoForm(){
    const [text, setText] = React.useState("");

    function handleSubmit(e){
        e.preventDefault();
        alert(`Submitted: ${text}`);
    }

    function handleChange(e){
        setText(e.target.value);
    }

    return (
        <form onSubmit="{handleSubmit">
            <input type="text" value={text} onChange={handleChange} /> 
            <button type="submit">Submit</button>
        </form>
    );
}