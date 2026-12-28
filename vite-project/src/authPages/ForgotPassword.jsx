import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../AuthLayout";
import { useState } from "react";
import axios from "axios";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [response, setResponse] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("https://employee-management-system-wy8m.onrender.com/auth/forgot-password", {email})
      .then((res) => {
        setResponse(res);
      })
      .catch((err) => {
        const data = err.response?.data;
        setError(
          typeof data === "string" && data
            ? data
            : data?.message ||
                data?.error ||
                "Something went wrong. Please try again later",
        );
      });
  };

  return (
    <AuthLayout
      leftTitle="Locked Out ?"
      leftDescription="It happens. We will email you a link to set a new password."
    >
      <div>
        {/* Mail Icon */}
        <div className="mb-6 flex justify-center items-center h-12 w-12 rounded-full bg-[#C4D8CF] text-[#16423C]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.7}
            stroke="currentColor"
            className="h-6 w-6"
          >
            <rect x="4.5" y="6.5" width="15" height="11" rx="1.5" />

            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m5.5 8 6.5 5 6.5-5"
            />
          </svg>
        </div>
        {/* Content */}
        <div>
          <h2 className="text-3xl font-bold text-[#16423C]">Forgot Password</h2>
          <p className="mt-2 text-sm leading-6 text-[#16423C]">
            Enter the email linked to your account and we will send a reset
            link.
          </p>
          <form onSubmit={handleSubmit} className="mt-3">
            <label className="mb-2 block text-sm front-medium text-[#16423C]">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-12 w-full rounded-lg border border-[#A9C1B7] bg-white px-4 text-sm "
            />
            <button
              type="submit"
              className="mt-5 h-12 w-full rounded-lg bg-[#16423C] text-sm font-medium text-white transition hover:bg-[#236960]"
            >
              Send reset link
            </button>
          </form>
          {response && (
            <p className="mt-3 text-sm text-green-700">{response}</p>
          )}

          {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
          <div className="text-center mt-6">
            <Link
              to="/login"
              className="text-sm font-medium text-[#16423C] underline underline-offset-2 hover:text-[#6A9C89]"
            >
              Back to sign in
            </Link>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
};

export default ForgotPassword;
