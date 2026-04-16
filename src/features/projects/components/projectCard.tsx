export default function ProjectCard() {
  return (
    <div className="bg-white rounded-lg shadow-md p-4">
        <h2 className="text-xl font-bold mb-2">Project Title</h2>
        <p className="text-gray-600 mb-4">Project description goes here. It can be a brief overview of the project objectives and goals.</p>
        <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Due Date: 2024-12-31</span>
            <span className="text-sm text-gray-500">Status: In Progress</span>
        </div>
    </div>
  )
}