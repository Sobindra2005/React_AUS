import { Link, useNavigate } from "react-router";

const projects = [
    {
        id: 1,
        name: "StudyNest",
        description: "A platform to manage and organize study resources.",
        category: "Web Application",
        path: '/study-nest'
    },
    {
        id: 2,
        name: "OTP Verification",
        description: "A simple OTP verification interface with countdown.",
        category: "React Practice",
        path: '/otp'

    },
    {
        id: 3,
        name: "Multi Form",
        description: "A multi-step form with input validation.",
        category: "React Practice",
        path: '/multi-form'
    },
    {
        id: 4,
        name: "Vouge",
        description: "A stylish fashion and clothing website.",
        category: "Web Design",
        path: '/vouge'

    },
    {
        id: 5,
        name: "Academy",
        description: "A Learning platform",
        category: "Instituion",
        path: '/academy'

    }
];

export function IntialView() {
    const navigate = useNavigate()

    function handleNavigate(path) {
        navigate(path)
    }

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="mx-auto max-w-5xl">
                <h1 className="mb-2 text-3xl font-bold text-gray-900">
                    My Projects
                </h1>
                <p className="mb-8 text-gray-500">
                    A collection of projects I've been working on.
                </p>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project) => (
                        <div
                            key={project.id}
                            className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                        >
                            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-100 text-xl">
                                📁
                            </div>

                            <span className="text-xs font-medium text-indigo-600">
                                {project.category}
                            </span>

                            <h2 className="mt-2 text-xl font-semibold text-gray-900">
                                {project.name}
                            </h2>

                            <p className="mt-2 text-sm leading-6 text-gray-500">
                                {project.description}
                            </p>


                            {/* <Link to={project.path} className="mt-5 text-sm font-semibold text-indigo-600 hover:text-indigo-800">
                                View Project →
                            </Link> */}
                            <button onClick={() => handleNavigate(project.path)} className="mt-5 text-sm font-semibold text-indigo-600 hover:text-indigo-800">
                                View Project →
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}