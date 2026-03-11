// import React from 'react'
import { useParams } from "react-router-dom"

const Post = ({ posts }) => {
  const { id } = useParams();
  const postID = Number(id);
  const post = posts.find(post => post.id === postID);

  if (!post) {
    return(
      <div className="text-5xl text-center m-5 text-red-500">
        Post Not Found
      </div>
    )
  }

  return (
    <div className="m-5">
        <h1 className="m-2 text-rose-300">ID : {post.id}</h1>
        <h1 className="text-4xl text-center mb-8">{post.title}</h1>
        <p className="text-xl m-4">{post.content}</p>
    </div>
  )
}

export default Post