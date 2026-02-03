import { useState } from "react";
import { ExternalLink, SquarePen } from "lucide-react";
import { cn } from "@/lib/utils";
import ProjectDetailsModal from "./components/projectDetailsModal";
import type { ProjectData } from "./components/projectDetailsModal";

interface Project {
  id: string;
  clientName: string;
  email: string;
  projectName: string;
  githubUrl: string;
  status: "In Progress" | "Active" | "Completed";
  created: string;
}

function Projects() {
  const [projects, setProjects] = useState<Project[]>([
    {
      id: "1",
      clientName: "John Doe",
      email: "john@example.com",
      projectName: "E-Commerce Platform",
      githubUrl: "https://github.com/example/ecommerce",
      status: "In Progress",
      created: "2024-11-15",
    },
    {
      id: "2",
      clientName: "Sarah Johnson",
      email: "sarah@techstart.com",
      projectName: "Mobile App Development",
      githubUrl: "https://github.com/example/mobile-app",
      status: "Active",
      created: "2024-12-01",
    },
    {
      id: "3",
      clientName: "Michael Chen",
      email: "michael@dataflow.com",
      projectName: "Analytics Dashboard",
      githubUrl: "https://github.com/example/analytics",
      status: "Completed",
      created: "2024-10-20",
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(
    null
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "In Progress":
        return "bg-orange-100 text-orange-700";
      case "Active":
        return "bg-green-100 text-green-700";
      case "Completed":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const handleEdit = (projectId: string) => {
    const project = projects.find((p) => p.id === projectId);
    if (project) {
      const projectData: ProjectData = {
        id: project.id,
        clientName: project.clientName,
        clientEmail: project.email,
        projectName: project.projectName,
        githubLink: project.githubUrl,
        status: project.status,
        description: "",
        internalNotes: "",
      };
      setSelectedProject(projectData);
      setIsModalOpen(true);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  const handleSaveProject = (projectData: ProjectData) => {
    setProjects((prevProjects) =>
      prevProjects.map((project) => {
        if (project.id === projectData.id) {
          return {
            ...project,
            clientName: projectData.clientName,
            email: projectData.clientEmail,
            projectName: projectData.projectName,
            githubUrl: projectData.githubLink,
            status: projectData.status,
          };
        }
        return project;
      })
    );
    handleCloseModal();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0F172A] mb-2">
            Projects
          </h1>
          <p className="text-base sm:text-lg text-gray-600">
            Manage all client projects and details
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">
                    Client Name
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">
                    Email
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">
                    Project
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">
                    GitHub
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">
                    Created
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {projects.map((project) => (
                  <tr
                    key={project.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <p className="text-sm sm:text-base text-[#0F172A] font-medium">
                        {project.clientName}
                      </p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <p className="text-sm sm:text-base text-gray-600">
                        {project.email}
                      </p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <p className="text-sm sm:text-base text-[#0F172A]">
                        {project.projectName}
                      </p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm sm:text-base text-[#6366F1] hover:text-[#4F46E5] transition-colors"
                      >
                        Link
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={cn(
                          "inline-flex items-center px-3 py-1 rounded-full text-xs sm:text-sm font-medium",
                          getStatusColor(project.status)
                        )}
                      >
                        {project.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <p className="text-sm sm:text-base text-gray-600">
                        {project.created}
                      </p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={() => handleEdit(project.id)}
                        className="text-gray-600 hover:text-[#6366F1] transition-colors p-1"
                        aria-label="Edit project"
                      >
                        <SquarePen className="w-5 h-5 text-[#6366F1]" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <ProjectDetailsModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveProject}
        project={selectedProject}
      />
    </div>
  );
}

export default Projects;
