// import React from 'react'

const About = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl text-white bg-[#226CE0] p-3">This is About section</h1>
      <div className="text-center flex justify-center align-middle m-4">
        <div>
          <img src="https://vite.dev/logo.svg" alt="vite" />
        </div>
        <div>
          <h2 className="text-3xl mb-5">About the website</h2>
          <p className="text-xl m-3 mt-3">This website is build as a simple project made with react and tailwind css</p>
          <p className="text-xl">One more thing this website is made up of Vite+React.</p>
          <p className="text-xl m-3 mt-3">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ratione accusantium commodi quibusdam minus saepe exercitationem veniam voluptatem. Sint, illum. Nulla voluptate recusandae corporis earum et autem nihil laboriosam, sint amet.</p>
        </div>
      </div>
    </div>
  )
}

export default About