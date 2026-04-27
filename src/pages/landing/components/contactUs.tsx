import { useState } from "react";
import { Mail, Phone, MapPin, Slack } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

function ContactUs() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { elementRef: leftRef, isVisible: leftVisible } = useScrollAnimation({
    threshold: 0.2,
    delay: 0,
  });

  const { elementRef: rightRef, isVisible: rightVisible } = useScrollAnimation({
    threshold: 0.2,
    delay: 200,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log("Form submitted:", formData);
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
      alert("Message sent successfully!");
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[oklch(0.15_0.05_260)] overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] right-[10%] w-[50vw] h-[50vw] bg-purple-600/20 rounded-full blur-[120px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-[10%] left-[10%] w-[50vw] h-[50vw] bg-blue-600/20 rounded-full blur-[100px] opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div
            ref={leftRef as React.RefObject<HTMLDivElement>}
            className={cn(
              "lg:col-span-1 space-y-6 scroll-slide-left",
              leftVisible && "visible"
            )}
          >
            <div className="glass-panel p-6 border-white/10">
              <div className="space-y-6">
                <ContactInfoItem
                  icon={Mail}
                  label="Email"
                  value="support@westechsolutions.com"
                />
                <ContactInfoItem
                  icon={Phone}
                  label="Phone"
                  value="+1 (940) 252-4949"
                />
                <ContactInfoItem
                  icon={MapPin}
                  label="Location"
                  value="Remote - Serving clients worldwide"
                />
              </div>
            </div>

            <div className="glass-panel p-6 border-white/10">
              <h3 className="text-xl font-bold text-white mb-3">
                Join Our Slack Community
              </h3>
              <p className="text-blue-200/70 mb-4 leading-relaxed">
                Connect with us directly on Slack for quick questions and
                real-time collaboration.
              </p>
              <Button className="w-full bg-[#0F172A] hover:bg-[#0F172A]/80 text-white rounded-lg py-6 flex items-center justify-center gap-2 border border-white/10 glass-button group">
                <Slack className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                Join Slack
              </Button>
            </div>
          </div>

          <div
            ref={rightRef as React.RefObject<HTMLDivElement>}
            className={cn(
              "lg:col-span-2 scroll-slide-right",
              rightVisible && "visible"
            )}
          >
            <div className="glass-panel p-8 border-white/10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-glow animate-gradient-x">
                Send Us a Message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-blue-200 mb-2"
                  >
                    Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className={cn(
                      "w-full px-4 py-3 rounded-lg border bg-white/5 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:bg-white/10 transition-all duration-300",
                      errors.name
                        ? "border-red-500"
                        : "border-white/10 focus:border-blue-500"
                    )}
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-blue-200 mb-2"
                  >
                    Email <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className={cn(
                      "w-full px-4 py-3 rounded-lg border bg-white/5 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:bg-white/10 transition-all duration-300",
                      errors.email
                        ? "border-red-500"
                        : "border-white/10 focus:border-blue-500"
                    )}
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-400">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-semibold text-blue-200 mb-2"
                  >
                    Subject <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What's this about?"
                    className={cn(
                      "w-full px-4 py-3 rounded-lg border bg-white/5 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:bg-white/10 transition-all duration-300",
                      errors.subject
                        ? "border-red-500"
                        : "border-white/10 focus:border-blue-500"
                    )}
                  />
                  {errors.subject && (
                    <p className="mt-1 text-sm text-red-400">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-blue-200 mb-2"
                  >
                    Message <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project..."
                    rows={6}
                    className={cn(
                      "w-full px-4 py-3 rounded-lg border bg-white/5 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:bg-white/10 transition-all duration-300 resize-none",
                      errors.message
                        ? "border-red-500"
                        : "border-white/10 focus:border-blue-500"
                    )}
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white rounded-3xl py-6 text-lg font-semibold shadow-lg shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed border-none primary-button hover:scale-105 transition-all duration-300"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const ContactInfoItem = ({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) => {
  return (
    <div className="flex items-start gap-4">
      <div className="bg-blue-500/20 rounded-lg p-3 shrink-0">
        <Icon className="w-5 h-5 text-blue-300" />
      </div>
      <div>
        <p className="font-bold text-white mb-1">{label}</p>
        <p className="text-blue-200/70 text-sm">{value}</p>
      </div>
    </div>
  );
};

export default ContactUs;
