// import { useState } from 'react'

import ProjectCard from "./features/projects/components/projectCard"

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <h1 className="text-3xl font-bold underline">
        project management dashboard
      </h1>
      <div className="mt-4">
        <p className="text-lg text-gray-700">Welcome to the project management dashboard! Here you can manage your projects, track progress, and collaborate with your team.</p>
      </div>
      <div className="mt-6">
        <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">Create New Project</button>
      </div>
      <div className="mt-6">
        <h2 className="text-2xl font-semibold mb-4">Your Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Example project cards */}
          <ProjectCard />
          <ProjectCard />
          {/* Add more project cards as needed */}
        </div>
      </div>
    </>
  )
}

export default App
