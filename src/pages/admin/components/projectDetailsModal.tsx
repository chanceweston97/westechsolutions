import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProjectDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (projectData: ProjectData) => void;
  project?: ProjectData | null;
}

export interface ProjectData {
  id?: string;
  clientName: string;
  clientEmail: string;
  projectName: string;
  githubLink: string;
  status: "In Progress" | "Active" | "Completed";
  description: string;
  internalNotes: string;
}

function ProjectDetailsModal({
  isOpen,
  onClose,
  onSave,
  project,
}: ProjectDetailsModalProps) {
  const [formData, setFormData] = useState<ProjectData>({
    clientName: "",
    clientEmail: "",
    projectName: "",
    githubLink: "",
    status: "In Progress",
    description: "",
    internalNotes: "",
  });
  useEffect(() => {
    if (project) {
      setFormData(project);
    } else {
      setFormData({
        clientName: "",
        clientEmail: "",
        projectName: "",
        githubLink: "",
        status: "In Progress",
        description: "",
        internalNotes: "",
      });
    }
  }, [project, isOpen]);
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = () => {
    onSave(formData);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <div
        className="relative bg-[#FFFFFFF2] rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto z-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-20"
        >
          <X className="w-5 h-5" />
        </button>
        <div className="p-4 sm:p-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-4">
            Project Details
          </h2>
          <div className="space-y-5">
            <div>
              <label
                htmlFor="clientName"
                className="block text-sm font-semibold text-[#0F172A] mb-2"
              >
                Client Name
              </label>
              <input
                type="text"
                id="clientName"
                name="clientName"
                value={formData.clientName}
                onChange={handleInputChange}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all text-sm sm:text-base bg-gray-50 text-[#0F172A]"
                placeholder="Enter client name"
              />
            </div>
            <div>
              <label
                htmlFor="clientEmail"
                className="block text-sm font-semibold text-[#0F172A] mb-2"
              >
                Client Email
              </label>
              <input
                type="email"
                id="clientEmail"
                name="clientEmail"
                value={formData.clientEmail}
                onChange={handleInputChange}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all text-sm sm:text-base bg-gray-50 text-[#0F172A]"
                placeholder="Enter client email"
              />
            </div>
            <div>
              <label
                htmlFor="projectName"
                className="block text-sm font-semibold text-[#0F172A] mb-2"
              >
                Project Name
              </label>
              <input
                type="text"
                id="projectName"
                name="projectName"
                value={formData.projectName}
                onChange={handleInputChange}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all text-sm sm:text-base bg-gray-50 text-[#0F172A]"
                placeholder="Enter project name"
              />
            </div>
            <div>
              <label
                htmlFor="githubLink"
                className="block text-sm font-semibold text-[#0F172A] mb-2"
              >
                GitHub Link
              </label>
              <input
                type="url"
                id="githubLink"
                name="githubLink"
                value={formData.githubLink}
                onChange={handleInputChange}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all text-sm sm:text-base bg-gray-50 text-[#0F172A]"
                placeholder="https://github.com/..."
              />
            </div>
            <div>
              <label
                htmlFor="status"
                className="block text-sm font-semibold text-[#0F172A] mb-2"
              >
                Status
              </label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleInputChange}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all text-sm sm:text-base bg-gray-50 text-[#0F172A] appearance-none cursor-pointer"
              >
                <option value="In Progress">In Progress</option>
                <option value="Active">Active</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="description"
                className="block text-sm font-semibold text-[#0F172A] mb-2"
              >
                Description
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={2}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all text-sm sm:text-base bg-gray-50 text-[#0F172A] resize-none"
                placeholder="Enter project description"
              />
            </div>
            <div>
              <label
                htmlFor="internalNotes"
                className="block text-sm font-semibold text-[#0F172A] mb-2"
              >
                Internal Notes
              </label>
              <textarea
                id="internalNotes"
                name="internalNotes"
                value={formData.internalNotes}
                onChange={handleInputChange}
                rows={2}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all text-sm sm:text-base bg-gray-50 text-[#0F172A] resize-none"
                placeholder="Enter internal notes"
              />
            </div>
          </div>

          <div className="flex gap-3 sm:gap-4 mt-5">
            <Button
              onClick={onClose}
              className="flex-1 bg-white border border-[#6366F1] text-[#6366F1] hover:bg-purple-50 rounded-3xl p-6 text-base font-semibold"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              className="flex-1 bg-linear-to-r from-[#6366F1] to-[#818CF8] hover:from-[#4F46E5] hover:to-[#7C3AED] text-white rounded-3xl p-6 text-base font-semibold"
            >
              Save Changes
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectDetailsModal;
