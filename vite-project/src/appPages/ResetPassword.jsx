import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import { Eye, EyeOff } from "lucide-react";
import PasswordRequirement from "../compnents/PasswordRequirement";

const ResetPassword = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Extract token from email link
  const token = searchParams.get("token");

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const hasMinLength = newPassword.length >= 8;

  const hasNumberAndSymbol =
    /[0-9]/.test(newPassword) && /[^A-Za-z0-9]/.test(newPassword);

  const hasUpperAndLower =
    /[A-Z]/.test(newPassword) && /[a-z]/.test(newPassword);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!token) {
      setError("Invalid or missing password reset link.");
      return;
    }
    if (!newPassword || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }
    if (!hasMinLength || !hasNumberAndSymbol || !hasUpperAndLower) {
      setError("Please meet all password requirements.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);

    await axios
      .post("https://employee-management-system-wy8m.onrender.com/auth/reset-password", {
        token,
        newPassword,
        confirmPassword,
      })
      .then(() => {
        setSuccess("Password reset successfully!");
        setNewPassword("");
        setConfirmPassword("");
        navigate(-1)
      })
      .catch((err) => {
        const data = err.response?.data
        console.log(err.response?.status, data);
        setError(
           typeof data==="string"? data :
            "Failed to reset password. The link may have expired.",
        );
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="min-h-screen bg-[#E9EFEC] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-[470px] bg-white border border-[#C4DAD2] rounded-[15px] px-[21px] py-[21px]">
        {/* Heading */}
        <h1 className="text-[30px] leading-[36px] font-bold text-[#16423C]">
          Reset password
        </h1>

        <p className="text-[14px] text-[#6A817A] mt-[5px] mb-[20px]">
          Create a new password for your account.
        </p>

        <form onSubmit={handleSubmit}>
          {/* New Password */}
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

          {/* Confirm Password */}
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

          {/* Error Message */}
          {error && <p className="text-sm text-red-600 mb-3">{error}</p>}

          {/* Success Message */}
          {success && <p className="text-sm text-green-700 mb-3">{success}</p>}

          {/* Buttons */}
          <div className="flex items-center gap-[10px]">
            <button
              type="submit"
              disabled={loading || !!success}
              className="h-[44px] px-[20px] bg-[#16423C] text-white text-[14px] font-semibold rounded-[9px] hover:bg-[#245B50] transition disabled:opacity-60"
            >
              {loading ? "Updating..." : "Reset password"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/login")}
              className="h-[44px] px-[20px] border border-[#244C45] text-[#244C45] text-[14px] font-semibold rounded-[9px] hover:bg-[#E9EFEC] transition"
            >
              Back to login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
