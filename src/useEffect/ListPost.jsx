import React, { useEffect, useState } from 'react'

export default function ListPost() {
    const [posts, setPosts] = useState([])
    
    
    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/posts')
            .then(response => response.json())
            .then(response => setPosts(response))
            .catch(error=>console.log(error))
    },[])
  return (
    <div>
        <h2>List des Post</h2>
        <ul>
            {posts.map((post) => <li>id : {post.id} / title :  {post.title} / body : {post.body}</li>)}
        </ul>
        Nombre de Post : {posts.length}
    </div>
  )
}
