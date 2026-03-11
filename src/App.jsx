// import { useState } from 'react'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./components/Home"
import About from "./components/About"
import Blogs from "./components/Blogs"
import Post from "./components/Post"

function App() {

  const posts = [
    {
        id: 1,
        title: "Lorem Ipsum",
        content: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum",
    },
    {
        id: 2,
        title: "My Blog",
        content: "First Page of my blogs",
    },
  ]

  const router = createBrowserRouter ([
    {
      path: "/",
      element: <> <Navbar/><Home/><Footer/> </>,
    },
    {
      path: "/About",
      element: <> <Navbar/><About/><Footer/> </>,
    },
    {
      path: "/Blogs",
      element: <> <Navbar/><Blogs posts={posts}/><Footer/> </>,
    },
    {
      path: "/Post/:id",
      element: <> <Navbar/><Post posts={posts}/><Footer/> </>,
    },
  ])

  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App