import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Eye, EyeOff } from "lucide-react";
import PasswordRequirement from "../compnents/PasswordRequirement";

const ChangePassword = () => {
  const navigate = useNavigate();

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Password validation
  const hasMinLength = newPassword.length >= 8;
  const hasNumberAndSymbol =
    /[0-9]/.test(newPassword) && /[^A-Za-z0-9]/.test(newPassword);
  const hasUpperAndLower =
    /[A-Z]/.test(newPassword) && /[a-z]/.test(newPassword);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!oldPassword || !newPassword || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (!hasMinLength || !hasNumberAndSymbol || !hasUpperAndLower) {
      setError("Please meet all password requirements.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("New password and confirm password do not match.");
      return;
    }

    if (oldPassword === newPassword) {
      setError("New password must be different from current password.");
      return;
    }

      setLoading(true);

      const token = sessionStorage.getItem("token");

      await axios.put(
        "https://employee-management-system-wy8m.onrender.com/auth/change-password",
        {
          oldPassword,
          newPassword,
          confirmPassword
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      .then(()=>{
        setSuccess("Password updated successfully!");

      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
      })
    .catch ((err)=>{
      console.log(err.response?.status, err.response?.data);

      setError(err.response?.data?.message|| "Failed to update password. Please try again.");
    })
    .finally (()=>{
      navigate(-1);
      setLoading(false);
    })
  };

  return (
    <div className="min-h-screen bg-[#E9EFEC] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-[470px] bg-white border border-[#C4DAD2] rounded-[15px] px-[21px] py-[21px]">
        <h1 className="text-[30px] leading-[36px] font-bold text-[#16423C] mb-[20px]">
          Change password
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="mb-[18px]">
            <label className="block text-[13px] font-semibold text-[#244C45] mb-[7px]">
              Current password
            </label>

            <div className="relative">
              <input
                type={showCurrentPassword ? "text" : "password"}
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                placeholder="Current password"
                className="w-full h-[44px] px-[13px] pr-11 border border-[#8EAAA0] rounded-[10px] text-[14px] text-[#244C45] outline-none focus:border-[#16423C] focus:ring-1 focus:ring-[#16423C]"
              />

              <button
                type="button"
                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6A817A]"
              >
                {showCurrentPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="mb-[18px]">
            <label className="block text-[13px] font-semibold text-[#244C45] mb-[7px]">
              New password
            </label>

            <div className="relative">
              <input
                type={showNewPassword ? "text" : "password"}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="New password"
                className="w-full h-[44px] px-[13px] pr-11 border border-[#8EAAA0] rounded-[10px] text-[14px] text-[#244C45] outline-none focus:border-[#16423C] focus:ring-1 focus:ring-[#16423C]"
              />

              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6A817A]"
              >
                {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="mb-[17px]">
            <label className="block text-[13px] font-semibold text-[#244C45] mb-[7px]">
              Confirm new password
            </label>

            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repeat new password"
                className="w-full h-[44px] px-[13px] pr-11 border border-[#8EAAA0] rounded-[10px] text-[14px] text-[#244C45] outline-none focus:border-[#16423C] focus:ring-1 focus:ring-[#16423C]"
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6A817A]"
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Password Requirements */}
          <div className="space-y-[7px] mb-[17px]">
            <PasswordRequirement met={hasMinLength}>
              At least 8 characters
            </PasswordRequirement>

            <PasswordRequirement met={hasNumberAndSymbol}>
              A number and a symbol
            </PasswordRequirement>

            <PasswordRequirement met={hasUpperAndLower}>
              Upper and lower case letters
            </PasswordRequirement>
          </div>

          {error && <p className="text-sm text-red-600 mb-3">{error}</p>}

          {success && <p className="text-sm text-green-700 mb-3">{success}</p>}

          <div className="flex items-center gap-[10px]">
            <button
              type="submit"
              disabled={loading}
              className="h-[44px] px-[20px] bg-[#16423C] text-white text-[14px] font-semibold rounded-[9px] hover:bg-[#245B50] transition disabled:opacity-60"
            >
              {loading ? "Updating..." : "Update password"}
            </button>

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="h-[44px] px-[20px] border border-[#244C45] text-[#244C45] text-[14px] font-semibold rounded-[9px] hover:bg-[#E9EFEC] transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChangePassword;
