import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

function SentEmail() {
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState<string>("");

  useEffect(() => {
    const emailFromState = (location.state as { email?: string })?.email;
    if (emailFromState) {
      setEmail(emailFromState);
    } else {
      setEmail("your.email@example.com");
    }
  }, [location]);

  const handleTryAgain = () => {
    navigate("/client/reset-password", {
      state: { email },
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-linear-to-b from-blue-50/30 to-white">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 md:p-10">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-green-500 flex items-center justify-center">
              <svg
                className="w-8 h-8 sm:w-10 sm:h-10 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#0F172A] mb-4">
            Check Your Email
          </h1>

          <p className="text-sm sm:text-base text-gray-600 text-center mb-6 leading-relaxed">
            We've sent a password reset link to{" "}
            <span className="font-bold text-[#0F172A]">{email}</span>. Click the
            link in the email to reset your password.
          </p>

          <div className="bg-purple-50 rounded-lg p-4 mb-6">
            <p className="text-xs sm:text-sm text-gray-600 text-center">
              Didn't receive the email? Check your spam folder or{" "}
              <button
                onClick={handleTryAgain}
                className="text-[#6366F1] font-semibold hover:underline"
              >
                try again
              </button>
            </p>
          </div>

          <Link to="/client/">
            <Button className="w-full bg-[#6366F1] hover:bg-[#4F46E5] text-white rounded-3xl py-3 sm:py-3.5 text-base sm:text-lg font-semibold shadow-lg flex items-center justify-center gap-2">
              <ArrowLeft className="w-5 h-5" />
              Back to Sign In
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default SentEmail;
