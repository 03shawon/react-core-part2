import { use } from "react"

export default function Post({post}){
    // const element = use(post)
    // console.log(element);
    return(
        <div className="card">
            <h4>Title :  {post.title} </h4>
            <p>{post.body}</p>
        </div>
    )
}