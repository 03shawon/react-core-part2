import { useState } from "react"

export default function Players() {
    const [run, setRun] = useState(0);
    const [six, setSix] = useState(0);
    const [four, setFour] = useState(0);
    const singleHandler = () => {
        const updateRun = run + 1;
        setRun(updateRun);
    }
    const twoHandler = () => {
        const updateRun = run + 2;
        setRun(updateRun);
    }
    const fourHandler = () => {
        const updateRun = run + 4;
        setRun(updateRun);
        const updateFour = four + 1;
        setFour(updateFour);
    }
    const sixHandler = () => {
        const updateRun = run + 6;

        setRun(updateRun);
        const updateSix = six + 1;
        setSix(updateSix);
    }

    return (
        <div style={{
            border: '2px solid blue',
            padding: '10px',
            borderRadius: '20px'
        }}>
            <h3>Batsman: Shakib Al Hasan</h3>
            <p onClick={sixHandler}><small>Total six: {six}</small></p>
            <p onClick={fourHandler}><small>Total four: {four}</small></p>
            <h1>Score: {run} </h1>
            <div>

                <button onClick={singleHandler}>Single</button>
                <button onClick={twoHandler}>Two</button>
                <button onClick={fourHandler}>Four</button>
                <button onClick={sixHandler}>Six</button>
            </div>
        </div>
    )
}