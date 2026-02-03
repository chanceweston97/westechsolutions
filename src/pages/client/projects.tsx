import { useState } from "react";
import { Circle, AlertCircle, CircleCheckBig, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface Milestone {
  id: string;
  name: string;
  status: "completed" | "in progress" | "pending";
}

interface Project {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  status: "In Progress" | "Planning" | "Completed";
  overallProgress: number;
  milestones: Milestone[];
}

function Projects() {
  const [projects] = useState<Project[]>([
    {
      id: "1",
      name: "E-Commerce Platform",
      startDate: "2024-11-15",
      endDate: "2025-01-15",
      status: "In Progress",
      overallProgress: 65,
      milestones: [
        { id: "1", name: "Design Phase", status: "completed" },
        { id: "2", name: "Frontend Development", status: "in progress" },
        { id: "3", name: "Backend API", status: "pending" },
        { id: "4", name: "Testing & Launch", status: "pending" },
      ],
    },
    {
      id: "2",
      name: "Mobile App Development",
      startDate: "2024-12-01",
      endDate: "2025-03-01",
      status: "Planning",
      overallProgress: 15,
      milestones: [
        { id: "1", name: "Requirements Gathering", status: "completed" },
        { id: "2", name: "UI/UX Design", status: "in progress" },
        { id: "3", name: "Development", status: "pending" },
        { id: "4", name: "Testing & Deployment", status: "pending" },
      ],
    },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "In Progress":
        return "bg-blue-100 text-blue-700";
      case "Planning":
        return "bg-gray-100 text-gray-700";
      case "Completed":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getMilestoneStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-700";
      case "in progress":
        return "bg-blue-100 text-blue-700";
      case "pending":
        return "bg-gray-100 text-gray-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getMilestoneIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CircleCheckBig className="w-6 h-6 text-white" />;
      case "in progress":
        return <Clock className="w-6 h-6 text-[#3B82F6]" />;
      case "pending":
        return <AlertCircle className="w-6 h-6 text-[#9CA3AF]" />;
      default:
        return <Circle className="w-4 h-4 text-[#9CA3AF]" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0F172A] mb-2">
            Projects
          </h1>
          <p className="text-base sm:text-lg text-gray-600">
            Track your active projects and milestones
          </p>
        </div>
        <div className="space-y-6">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              getStatusColor={getStatusColor}
              getMilestoneStatusColor={getMilestoneStatusColor}
              getMilestoneIcon={getMilestoneIcon}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const ProjectCard = ({
  project,
  getStatusColor,
  getMilestoneStatusColor,
  getMilestoneIcon,
}: {
  project: Project;
  getStatusColor: (status: string) => string;
  getMilestoneStatusColor: (status: string) => string;
  getMilestoneIcon: (status: string) => React.ReactNode;
}) => {
  return (
    <div className="bg-white rounded-xl p-4 sm:p-6 shadow-md">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-6 gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] mb-1">
            {project.name}
          </h2>
          <p className="text-sm text-gray-600">
            {project.startDate} - {project.endDate}
          </p>
        </div>
        <span
          className={cn(
            "px-3 py-1 rounded-full text-xs sm:text-sm font-medium w-fit",
            getStatusColor(project.status)
          )}
        >
          {project.status}
        </span>
      </div>
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-[#0F172A]">
            Overall Progress
          </span>
          <span className="text-sm font-semibold text-[#0F172A]">
            {project.overallProgress}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div
            className="bg-[#6366F1] h-2.5 rounded-full transition-all duration-300"
            style={{ width: `${project.overallProgress}%` }}
          />
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-[#0F172A] mb-3">
          Milestones
        </h3>
        <div className="flex flex-col gap-3">
          {project.milestones.map((milestone) => (
            <div
              key={milestone.id}
              className="bg-linear-to-r from-[#6366F1] to-[#818CF8] rounded-lg p-3 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <div
                  className={
                    "w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                  }
                >
                  {getMilestoneIcon(milestone.status)}
                </div>
                <p className="text-xs sm:text-sm font-medium text-[#0F172A] truncate">
                  {milestone.name}
                </p>
              </div>

              <span
                className={cn(
                  "inline-block py-2 px-4 rounded-full text-xs font-medium mt-1",
                  getMilestoneStatusColor(milestone.status)
                )}
              >
                {milestone.status === "in progress"
                  ? "in progress"
                  : milestone.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
