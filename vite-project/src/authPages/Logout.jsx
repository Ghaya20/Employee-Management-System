import { Link } from "react-router-dom";
import AuthLayout from "../AuthLayout";

const Logout = () => {
  return (
    <AuthLayout leftTitle="See you soon" leftDescription="Your session has ended and this device is no longer signed in">
    <div>
      {/* Success Icon */}
      <div className="mb-6 h-12 w-12 flex justify-center items-center rounded-full bg-[#C4D8CF] text-[#16423C]">
         <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="h-6 w-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m5 12.5 4.2 4.2L19 7"
            />
          </svg>
      </div>

      {/* Content */}
      <div className="mb-7">
        <h2 className="text-3xl font-bold text-[#16423C]">
          You have been signed out
        </h2>
        <p className="mt-3 text-sm leading-6 text-[#16423C]">
          For your security, close this window if you are on a shared computer.
        </p>
        <Link to="/login" className="mt-7 h-12 w-full flex items-center justify-center rounded-lg bg-[#16423C] text-sm font-medium text-white transition hover:bg-[#20574E]">
          Sign in again
        </Link>
      </div>
    </div>

    </AuthLayout>
  );
};

export default Logout;
