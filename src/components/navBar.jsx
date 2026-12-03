import { NavLink } from "react-router";

export default function Navbar() {
    const projects = [
        { label: "Home", path: "/" },
        { label: "StudyNest", path: "/study-nest" },
        { label: "OTP Verification", path: "/otp" },
        { label: "Multi Form", path: "/multi-form" },
        { label: "Vouge", path: "/vouge" },
    ];
    return (
        <nav className="border-b border-gray-200 bg-white px-8 py-4">
            <div className="mx-auto flex max-w-5xl items-center justify-between">

                {/* Logo */}
                <h1 className="text-xl font-bold text-indigo-600">
                    MyProjects.
                </h1>

                {/* Project Links */}
                <div className="flex items-center gap-6">
                    {projects.map((project) => (
                        <NavLink
                            key={project.label}
                            to={project.path}
                            className="text-sm font-medium text-gray-600 transition hover:text-indigo-600"
                        >
                            {project.label}
                        </NavLink>
                    ))}
                </div>

            </div>
        </nav>
    );
}
