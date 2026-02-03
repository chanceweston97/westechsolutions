import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import AddUserModal from "./components/addUserModal";
import type { UserData } from "./components/addUserModal";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: "Active" | "Removed";
}

function UserManagement() {
  const [users, setUsers] = useState<User[]>([
    {
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      role: "Client",
      status: "Active",
    },
    {
      id: "2",
      name: "Sarah Johnson",
      email: "sarah@techstart.com",
      role: "Client",
      status: "Active",
    },
    {
      id: "3",
      name: "Michael Chen",
      email: "michael@dataflow.com",
      role: "Client",
      status: "Active",
    },
    {
      id: "4",
      name: "Emily Rodriguez",
      email: "emily@cloudventures.com",
      role: "Client",
      status: "Removed",
    },
  ]);

  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-[#ECFDF5] text-[#10B981]";
      case "Removed":
        return "bg-[#FFF1F2] text-[#EF4444]";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const handleAddUser = () => {
    setIsAddUserModalOpen(true);
  };

  const handleCloseAddUserModal = () => {
    setIsAddUserModalOpen(false);
  };

  const handleAddNewUser = (userData: UserData) => {
    const newUser: User = {
      id: String(users.length + 1),
      name: userData.fullName,
      email: userData.email,
      role: userData.role,
      status: "Active",
    };

    setUsers((prev) => [newUser, ...prev]);

    setIsAddUserModalOpen(false);

    console.log("User added:", newUser);
  };

  const handleToggleStatus = (userId: string, currentStatus: string) => {
    console.log(
      `Toggle status for user ${userId} from ${currentStatus} to ${
        currentStatus === "Active" ? "Removed" : "Active"
      }`
    );
  };

  const handleDelete = (userId: string) => {
    console.log("Delete user:", userId);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="">
        <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0F172A] mb-2">
              User Management
            </h1>
            <p className="text-base sm:text-lg text-gray-600">
              Manage user access and permissions
            </p>
          </div>
          <Button
            onClick={handleAddUser}
            className="bg-linear-to-r from-[#6366F1] to-[#818CF8] hover:from-[#4F46E5] hover:to-[#7C3AED] text-white rounded-3xl p-6 text-base font-semibold flex items-center gap-2 shrink-0"
          >
            <Plus className="w-5 h-5" />
            Add User
          </Button>
        </div>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">
                    Name
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">
                    Email
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">
                    Role
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {users.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <p className="text-sm sm:text-base text-[#0F172A] font-medium">
                        {user.name}
                      </p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <p className="text-sm sm:text-base text-gray-600">
                        {user.email}
                      </p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <p className="text-sm sm:text-base text-[#0F172A]">
                        {user.role}
                      </p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={cn(
                          "inline-flex items-center px-3 py-1 rounded-full text-xs sm:text-sm font-medium",
                          getStatusColor(user.status)
                        )}
                      >
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() =>
                            handleToggleStatus(user.id, user.status)
                          }
                          className={cn(
                            "text-sm sm:text-base font-medium transition-colors",
                            user.status === "Active"
                              ? "text-orange-600 hover:text-orange-700"
                              : "text-green-600 hover:text-green-700"
                          )}
                        >
                          {user.status === "Active" ? "Deactivate" : "Activate"}
                        </button>
                        <button
                          onClick={() => handleDelete(user.id)}
                          className="text-[#EF4444] hover:text-[#DC2626] transition-colors p-1"
                          aria-label="Delete user"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <AddUserModal
        isOpen={isAddUserModalOpen}
        onClose={handleCloseAddUserModal}
        onAdd={handleAddNewUser}
      />
    </div>
  );
}

export default UserManagement;
