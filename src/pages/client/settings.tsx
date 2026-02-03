import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ProfileData {
  fullName: string;
  email: string;
  company: string;
  phone: string;
}

interface BillingData {
  billingAddress: string;
  city: string;
  state: string;
  zipCode: string;
}

interface ProfileErrors {
  fullName?: string;
  email?: string;
  company?: string;
  phone?: string;
}

interface BillingErrors {
  billingAddress?: string;
  city?: string;
  state?: string;
  zipCode?: string;
}

function Settings() {
  const [profileData, setProfileData] = useState<ProfileData>({
    fullName: "John Doe",
    email: "john@example.com",
    company: "Acme Inc",
    phone: "+1 (555) 123-4567",
  });
  const [profileErrors, setProfileErrors] = useState<ProfileErrors>({});
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  const [billingData, setBillingData] = useState<BillingData>({
    billingAddress: "123 Main St, Suite 100",
    city: "San Francisco",
    state: "CA",
    zipCode: "94102",
  });
  const [billingErrors, setBillingErrors] = useState<BillingErrors>({});
  const [isSavingBilling, setIsSavingBilling] = useState(false);

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (profileErrors[name as keyof ProfileErrors]) {
      setProfileErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const validateProfile = (): boolean => {
    const newErrors: ProfileErrors = {};

    if (!profileData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!profileData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profileData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!profileData.company.trim()) {
      newErrors.company = "Company is required";
    }

    if (!profileData.phone.trim()) {
      newErrors.phone = "Phone is required";
    } else if (!/^\+?[\d\s\-()]+$/.test(profileData.phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }

    setProfileErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleProfileSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateProfile()) {
      return;
    }

    setIsSavingProfile(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log("Profile updated:", profileData);
    } catch (error) {
      console.error("Error updating profile:", error);
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handleBillingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setBillingData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (billingErrors[name as keyof BillingErrors]) {
      setBillingErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const validateBilling = (): boolean => {
    const newErrors: BillingErrors = {};

    if (!billingData.billingAddress.trim()) {
      newErrors.billingAddress = "Billing address is required";
    }

    if (!billingData.city.trim()) {
      newErrors.city = "City is required";
    }

    if (!billingData.state.trim()) {
      newErrors.state = "State is required";
    }

    if (!billingData.zipCode.trim()) {
      newErrors.zipCode = "ZIP code is required";
    } else if (!/^\d{5}(-\d{4})?$/.test(billingData.zipCode)) {
      newErrors.zipCode = "Please enter a valid ZIP code";
    }

    setBillingErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBillingSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateBilling()) {
      return;
    }

    setIsSavingBilling(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log("Billing updated:", billingData);
    } catch (error) {
      console.error("Error updating billing:", error);
    } finally {
      setIsSavingBilling(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0F172A] mb-2">
            Settings
          </h1>
          <p className="text-base sm:text-lg text-gray-600">
            Manage your account settings
          </p>
        </div>

        <Card className="p-6 sm:p-8 mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] mb-6">
            Profile Information
          </h2>
          <form onSubmit={handleProfileSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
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
                  value={profileData.fullName}
                  onChange={handleProfileChange}
                  className={cn(
                    "w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all text-sm sm:text-base bg-white",
                    profileErrors.fullName
                      ? "border-red-500"
                      : "border-gray-300 focus:border-purple-500"
                  )}
                />
                {profileErrors.fullName && (
                  <p className="mt-1 text-sm text-red-500">
                    {profileErrors.fullName}
                  </p>
                )}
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
                  value={profileData.email}
                  onChange={handleProfileChange}
                  className={cn(
                    "w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all text-sm sm:text-base bg-white",
                    profileErrors.email
                      ? "border-red-500"
                      : "border-gray-300 focus:border-purple-500"
                  )}
                />
                {profileErrors.email && (
                  <p className="mt-1 text-sm text-red-500">
                    {profileErrors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="company"
                  className="block text-sm font-semibold text-[#0F172A] mb-2"
                >
                  Company
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={profileData.company}
                  onChange={handleProfileChange}
                  className={cn(
                    "w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all text-sm sm:text-base bg-white",
                    profileErrors.company
                      ? "border-red-500"
                      : "border-gray-300 focus:border-purple-500"
                  )}
                />
                {profileErrors.company && (
                  <p className="mt-1 text-sm text-red-500">
                    {profileErrors.company}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-semibold text-[#0F172A] mb-2"
                >
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={profileData.phone}
                  onChange={handleProfileChange}
                  className={cn(
                    "w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all text-sm sm:text-base bg-white",
                    profileErrors.phone
                      ? "border-red-500"
                      : "border-gray-300 focus:border-purple-500"
                  )}
                />
                {profileErrors.phone && (
                  <p className="mt-1 text-sm text-red-500">
                    {profileErrors.phone}
                  </p>
                )}
              </div>
            </div>

            <Button
              type="submit"
              disabled={isSavingProfile}
              className="bg-[#6366F1] hover:bg-[#4F46E5] text-white rounded-xl px-6 py-3 text-base font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSavingProfile ? "Saving..." : "Save Changes"}
            </Button>
          </form>
        </Card>

        <Card className="p-6 sm:p-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] mb-6">
            Billing Information
          </h2>
          <form onSubmit={handleBillingSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="billingAddress"
                className="block text-sm font-semibold text-[#0F172A] mb-2"
              >
                Billing Address
              </label>
              <input
                type="text"
                id="billingAddress"
                name="billingAddress"
                value={billingData.billingAddress}
                onChange={handleBillingChange}
                className={cn(
                  "w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all text-sm sm:text-base bg-white",
                  billingErrors.billingAddress
                    ? "border-red-500"
                    : "border-gray-300 focus:border-purple-500"
                )}
              />
              {billingErrors.billingAddress && (
                <p className="mt-1 text-sm text-red-500">
                  {billingErrors.billingAddress}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              <div>
                <label
                  htmlFor="city"
                  className="block text-sm font-semibold text-[#0F172A] mb-2"
                >
                  City
                </label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={billingData.city}
                  onChange={handleBillingChange}
                  className={cn(
                    "w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all text-sm sm:text-base bg-white",
                    billingErrors.city
                      ? "border-red-500"
                      : "border-gray-300 focus:border-purple-500"
                  )}
                />
                {billingErrors.city && (
                  <p className="mt-1 text-sm text-red-500">
                    {billingErrors.city}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="state"
                  className="block text-sm font-semibold text-[#0F172A] mb-2"
                >
                  State
                </label>
                <input
                  type="text"
                  id="state"
                  name="state"
                  value={billingData.state}
                  onChange={handleBillingChange}
                  className={cn(
                    "w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all text-sm sm:text-base bg-white",
                    billingErrors.state
                      ? "border-red-500"
                      : "border-gray-300 focus:border-purple-500"
                  )}
                />
                {billingErrors.state && (
                  <p className="mt-1 text-sm text-red-500">
                    {billingErrors.state}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="zipCode"
                  className="block text-sm font-semibold text-[#0F172A] mb-2"
                >
                  ZIP Code
                </label>
                <input
                  type="text"
                  id="zipCode"
                  name="zipCode"
                  value={billingData.zipCode}
                  onChange={handleBillingChange}
                  className={cn(
                    "w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all text-sm sm:text-base bg-white",
                    billingErrors.zipCode
                      ? "border-red-500"
                      : "border-gray-300 focus:border-purple-500"
                  )}
                />
                {billingErrors.zipCode && (
                  <p className="mt-1 text-sm text-red-500">
                    {billingErrors.zipCode}
                  </p>
                )}
              </div>
            </div>

            <Button
              type="submit"
              disabled={isSavingBilling}
              className="bg-[#6366F1] hover:bg-[#4F46E5] text-white rounded-xl px-6 py-3 text-base font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSavingBilling ? "Updating..." : "Update Billing Info"}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}

export default Settings;
