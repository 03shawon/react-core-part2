import { use } from "react"
import User from "./User";

export default function Users({fetchUsers}){
    const users = use(fetchUsers);
    console.log(users);
    // const user = use(fetchUsers)
    // console.log(user)

    return(
        <div className="card">
            <h3>User: {users.length}</h3>
            {
                users.map(user => <User key={user.id} user = {user}></User>)
            }
        </div>
    )
}