import { useState } from "react";

export default function Practice()
{
    const [count,setCount]=useState(0);
    const [name,setName]=useState("");
    const [showname,setShowname]=useState(false)

    return(
        <>
        <h1>
            Understanding counter.
        </h1>

        <div> 
            <h2>
                COunter Example
            </h2>
            <p>
                Click the dec to decrement timer. 
            </p>
            <button onClick={()=>setCount(count-1)}>Decrement</button>
        
        </div>
        <div>
            <p>
                Click the inc to increment timer. 
            </p>
            <button onClick={()=>setCount(count+1)}>Increment</button>
        </div>

        <p>
            {count}
        </p>

        <div>
            <h3>
                Change name example.
            </h3>
            <input type="name" onChange={(e)=>setName(e.target.value)}>
            </input>
           
            <button onClick={()=>setShowname(true)}>
                ShowName
            </button>
             {showname && (
                    <p className="mt-3 text-lg">
                        Your name is: <span className="font-bold">{name}</span>
                    </p>
                )}
        </div>
        </>
    )

}