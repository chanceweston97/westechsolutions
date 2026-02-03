import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AddUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (userData: UserData) => void;
}

export interface UserData {
  fullName: string;
  email: string;
  role: string;
}

function AddUserModal({ isOpen, onClose, onAdd }: AddUserModalProps) {
  const [formData, setFormData] = useState<UserData>({
    fullName: "",
    email: "",
    role: "Client",
  });

  useEffect(() => {
    if (!isOpen) {
      setFormData({
        fullName: "",
        email: "",
        role: "Client",
      });
    }
  }, [isOpen]);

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

  const handleAdd = () => {
    if (!formData.fullName || !formData.email || !formData.role) {
      alert("Please fill in all required fields");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert("Please enter a valid email address");
      return;
    }

    onAdd(formData);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      <div
        className="relative bg-[#FFFFFFF2] rounded-xl shadow-xl w-full max-w-md z-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-20"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-6">
            Add New User
          </h2>

          <div className="space-y-5">
            <div>
              <label
                htmlFor="fullName"
                className="block text-sm font-semibold text-[#0F172A] mb-2"
              >
                Full Name
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all text-sm sm:text-base bg-gray-50 text-[#0F172A]"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-[#0F172A] mb-2"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all text-sm sm:text-base bg-gray-50 text-[#0F172A]"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label
                htmlFor="role"
                className="block text-sm font-semibold text-[#0F172A] mb-2"
              >
                Role
              </label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all text-sm sm:text-base bg-gray-50 text-[#0F172A] appearance-none cursor-pointer"
              >
                <option value="Client">Client</option>
                <option value="Admin">Admin</option>
              </select>
            </div>
          </div>

          <div className="flex gap-3 sm:gap-4 mt-8">
            <Button
              onClick={onClose}
              className="flex-1 bg-white border border-[#6366F1] text-[#6366F1] hover:bg-purple-50 rounded-3xl p-6 text-base font-semibold"
            >
              Cancel
            </Button>
            <Button
              onClick={handleAdd}
              className="flex-1 bg-linear-to-r from-[#6366F1] to-[#818CF8] hover:from-[#4F46E5] hover:to-[#7C3AED] text-white rounded-3xl p-6 text-base font-semibold"
            >
              Add User
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddUserModal;
