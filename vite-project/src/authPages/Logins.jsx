import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../AuthLayout";
import { useState } from "react";
import axios from "axios";
import { Eye, EyeClosed, EyeOff } from "lucide-react";

const Logins = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios
      .post("https://employee-management-system-wy8m.onrender.com/auth/login", {
        username: username,
        password: password,
      })
      .then((res) => {
        sessionStorage.setItem("token", res.data);
        navigate("/dashboard");
      })
      .catch((err) => {
        const data = err.response?.data;
        console.log(err.response?.status, data);
        setError(typeof data === "string"? data?.error : "Failed to login. Please try again later")
      });
  };
  return (
    <AuthLayout
      leftTitle="Welcome Back"
      LeftDescription="Sign in to see and manage your account"
    >
      <div className="w-full max-w-md mx-auto px-4 flex flex-col h-full justify-center gap-y-2">
        <h2 className="text-3xl font-bold text-[#16423C]">Sign in</h2>
        <p className="text-[#3f6355] ">
          Enter your details to access your account.
        </p>
        <form className="flex flex-col my-3" onSubmit={handleSubmit}>
          <label className="text-sm mb-1 font-semibold text-[#16423C]">
            Username
          </label>
          <input
            type="text"
            placeholder="Your username"
            name="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="ring-1 ring-[#3f6355] rounded-xl w-[90%] px-2 py-3 mb-5"
          />
          <label className="text-sm mb-1 font-semibold text-[#16423C]">
            Password
          </label>
          <div className="relative">
            <input
              type={showCurrentPassword ? "text" : "password"}
              placeholder="Your password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="ring-1 ring-[#3f6355] rounded-xl w-[90%] px-2 py-3 mb-3"
            />
            <button
              type="button"
              onClick={() => setShowCurrentPassword(!showCurrentPassword)}
              className="absolute right top-1/2 -translate-y-4 -translate-x-8"
            >
              {showCurrentPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {error && <p className="text-red-700"> {error}</p>}

          <div className="flex justify-between w-[90%] my-3 text-[#16423C] pr-1">
            <label>
              <input type="checkbox" name="remember" className="mx-2" />
              Keep me signed in
            </label>

            <Link
              to="/forgot-password"
              className="underline underline-offset-2 font-semibold"
            >
              Forgot password
            </Link>
          </div>

          <button
            type="submit"
            className="rounded-xl w-[91%] py-2 text-white bg-[#16423C] hover:bg-[#266d63]"
          >
            Sign in
          </button>
        </form>
      </div>
    </AuthLayout>
  );
};
export default Logins;
