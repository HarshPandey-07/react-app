// import React from 'react'
import { Link } from "react-router-dom"

const Blogs = ({posts}) => {

  return (
    <>
      <div>
        <div className="text-4xl text-center p-3 bg-[#E7A977]">Blogs page</div>
        <div className="flex flex-wrap justify-center align-middle">
          {posts.map(item => {
            return (
              <>
                <div className="bg-slate-200 text-black shadow-lg shadow-slate-500 font-semibold w-96 m-3 p-3 border-2 border-slate-500 rounded" key={item.id}>
                  <p>ID: {item.id}</p>
                  <p>Title: {item.title}</p>
                  <Link className="text-blue-600 hover:underline" to={`/post/${item.id}`}>Read more</Link>
                </div>
              </>
            )
          })}
        </div>
      </div>
    </>
  )
}

export default Blogs