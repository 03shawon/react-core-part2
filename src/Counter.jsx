import { useState } from "react"

export default function Counter() {
    const [count, setCount] = useState(0)
    const countHandler = () => {
        const newCount = count+1;
        setCount(newCount);
    }

    const counterStyle = {
        border: '2px solid red',
        borderRadius: '20px',
        margin: '10px',
        padding: '10px'
    }
    const btnStyle = {
        color: 'primary',
        backgroundColor: 'gray'
    }
    return (
        <div style={counterStyle}>
            <h3>Count: {count} </h3>
            <button style={btnStyle} onClick={countHandler}>Add</button>
        </div>
    )
}