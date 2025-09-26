import { useState } from "react"

const  ChildComponent=()=>{
        return(
        <div>
            <h2>this is child Component</h2>
            <p>name:{name}</p>
            name:<input type="text" value={name} name="" id="" onChange={ setName=(e)=>{e.target.value}}  />

        </div>
    )
}
export default ChildComponent