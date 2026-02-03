import { useState } from "react";
import {
  MessageSquare,
  Hash,
  ExternalLink,
  CircleCheckBig,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

function Slack() {
  const [isConnected] = useState(true);
  const workspaceName = "AngelByte Studio Workspace";

  const handleOpenSlack = () => {
    console.log("Opening Slack workspace...");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0F172A] mb-2">
            Slack
          </h1>
          <p className="text-base sm:text-lg text-gray-600">
            Connect with your development team
          </p>
        </div>
        <Card className="p-8 sm:p-12 shadow-lg">
          <div className="flex flex-col items-center text-center">
            <div className="mb-6 sm:mb-8">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-[#6366F1] rounded-xl flex items-center justify-center shadow-lg">
                <MessageSquare className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
              </div>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0F172A] mb-4 sm:mb-6">
              Slack Workspace
            </h2>
            <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 max-w-lg">
              All project communication happens in our dedicated Slack
              workspace. Connect with your development team, share files, and
              get real-time updates.
            </p>
            {isConnected && (
              <div className="w-full max-w-md mb-6 sm:mb-8">
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 sm:p-5">
                  <div className="flex flex-col gap-3 sm:gap-4">
                    <div className="flex gap-5 mx-auto">
                      <CircleCheckBig className="w-6 h-6 sm:w-8 sm:h-8 text-[#22C55E]" />
                      <p className="text-base sm:text-lg font-semibold text-green-700 mb-1 text-center">
                        Connected
                      </p>
                    </div>
                    <div>
                      <p className="text-sm sm:text-base text-gray-600">
                        You're connected to{" "}
                        <span className="text-green-700 font-medium">
                          {workspaceName}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <Button
              onClick={handleOpenSlack}
              className="w-full sm:w-auto bg-[#6366F1] hover:bg-[#4F46E5] text-white rounded-3xl p-6 sm:p-6 text-base sm:text-lg font-semibold flex items-center justify-center gap-3 shadow-md"
            >
              <Hash className="w-5 h-5 sm:w-6 sm:h-6" />
              <span>Open Slack Workspace</span>
              <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5" />
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default Slack;
