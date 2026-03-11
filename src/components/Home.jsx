// import React from 'react'

const Home = () => {
  return (
    <>
          <h1 className="bg-[#7EA172] text-center text-3xl p-3">Home Page</h1>
        <div className="heros-div flex justify-between">
            <div className="m-5">
            <img className="max-w-[500px] max-h-[400px]" src="https://www.shutterstock.com/image-vector/cute-astronaut-floating-space-cartoon-600nw-2201661087.jpg" alt="Space-pic" />
            </div> 
            <div className="m-5 mr-10 text-2xl">
                <h1 className="text-4xl font-semibold mb-8">Here are some points releted to website</h1>
                <p className="mt-4">This is blog website.</p>
                <p className="mt-4">This is website realated to showcase some stored data.</p>
            </div>
        </div>
    </>
  )
}

export default Home