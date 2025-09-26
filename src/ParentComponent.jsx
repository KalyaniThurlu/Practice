import { useState } from "react";
import ChildComponent from "./ChildComponent";

const ParentComponent=()=>{
    const [name,setName]=useState("latha");

    return(
        <div>
            <p>name:{name}</p>
            <h2>this is ParentComponent</h2>
            <ChildComponent setName={setName} name={name} />
        </div>
    )
}
export default ParentComponent;