import { useState } from "react";
import DecrButton from "./decrButton";
import IncrButton from "./incrButton";
import ResetButton from "./ResetButton";

export default function Counter(){
    const[count, setCount] = useState(0);
    const increase = () => setCount(count+1);
    const decrease = () => setCount(count-1);
    const reset = () => setCount(0);

    return(
        <div>
            <h2>Counter: {count}</h2>
            <IncrButton onClick={increase}/>
            <DecrButton onClick={decrease}/>
            <ResetButton onClick={reset}/>
        </div>
    )
}