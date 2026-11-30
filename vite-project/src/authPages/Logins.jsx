import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../AuthLayout";
import { useState } from "react";
import axios from "axios";

const Logins = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:8080/api/auth/login", {
        username: username,
        password: password,
      })
      .then((res) => {
        sessionStorage.setItem("token", res.data);
        navigate("/dashboard");
      })
      .catch((err) => {
        console.log(err);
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
          <input
            type="password"
            placeholder="Your password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="ring-1 ring-[#3f6355] rounded-xl w-[90%] px-2 py-3 mb-3"
          />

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
            className="rounded-xl w-[91%] py-2 text-white bg-[#16423C]"
          >
            Sign in
          </button>
        </form>
      </div>
    </AuthLayout>
  );
};
export default Logins;
