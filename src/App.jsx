
import { Suspense } from 'react'
import './App.css'
import Counter from './Counter'
import Players from './Player'
import Users from './Users'
import Friends from './Friends'
import Posts from './Posts'

const fetchUsers = fetch('https://jsonplaceholder.typicode.com/users')
  .then(res => res.json())

const fetchFriends = fetch("https://jsonplaceholder.typicode.com/users")
  .then(fri => fri.json())

const fetchPosts = async()=>{
  const res = await fetch('https://jsonplaceholder.typicode.com/posts')
  return res.json()
}

function App() {
  const postPromise = fetchPosts();

  function handleClick() {
    alert('button 1 click')
  }
  const handleClick2 = () => {
    alert('button 2 clicked')
  }

  const addNumber = (num) => {
    num = num + 10;
    alert(num);
  }

  return (

    <>

      <h1> React core 2</h1>

      <Suspense fallback={<p>Posts are loading</p>}>
        <Posts postPromise = {postPromise}></Posts>
      </Suspense>
{/* 
      <Suspense fallback={<h3>Loading...</h3>}>
        <Users fetchUsers={fetchUsers}></Users>
      </Suspense> */}

      <Suspense fallback={<h3>Friends are coming..</h3>}>
        <Friends frd ={fetchFriends}>

        </Friends>
      </Suspense>

      <Players></Players>
      <Counter></Counter>
      <button onClick={handleClick}>button 1</button>
      <button onClick={handleClick2}>button 2</button>
      <button onClick={() => addNumber(10)}>button 3</button>

    </>
  )
}

export default App
