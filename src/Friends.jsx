import { use } from "react"

export default function Friends({frd}){
    const data = use(frd);
    // console.log(data);

    return(
        <div className="card">
            <h3>Friends:{data.length} </h3>
        </div>
    )
}