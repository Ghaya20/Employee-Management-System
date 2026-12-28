import { Link, useNavigate } from "react-router-dom";
import {
  CalendarDays,
  CalendarCheck,
  Clock,
  ClipboardList,
  ArrowRight,
  BriefcaseBusiness,
} from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";

function StatCard({ title, value, icon: Icon }) {
  return (
    <div className="rounded-xl border border-[#C4D8CF] bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{title} </p>
        <div className="rounded-lg bg-[#EAF1ED] p-2">
          <Icon size={20} className="[#16423C]" />
        </div>
      </div>
      <h2 className="mt-4 text-2xl font-bold text-[#16423C]">{value}</h2>
    </div>
  );
}

function SectionHeading({ title, link, to }) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <h2 className="text-lg font-semibold text-[#16423C]">{title}</h2>

      {link && (
        <Link
          to={to}
          className="flex items-center gap-1 text-sm font-medium text-[#6A9C89] hover:text-[#16423C]"
        >
          {link}
          <ArrowRight size={16} />
        </Link>
      )}
    </div>
  );
}

function PersonRow({ person }) {
  return (
    <div className="flex justify-start items-center gap-3 py-3">
      <div className="flex flex-col items-start min-w-0 ">
          <p className="font-medium text-gray-800">
            {person.firstName}{" "}{person.lastName}
          </p>
          <p className="text-sm text-gray-500">{person.designation} </p>
      </div>

      {/* {status && (
        <span
          className={`shrink-0 rounded-full x-3 py-1 text-xs font-medium ${
            status === "Present"
              ? "bg-green-100 text-green-700"
              : "bg-orange-100 text-orange-700"
          }`}
        >
          {status}
        </span>
      )} */}
    </div>
  );
}

function ReportingManager({ manager }) {
  if (!manager) return null;
  return (
    <div className="rounded-xl border-[#C4D8CF] bg-white p-5">
      <div className="flex items-center gap-2">
        <BriefcaseBusiness size={19} className="text-[#6A9C89]" />
        <h2 className="font-semibold text-[#16423C]">Reporting Manager </h2>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <div className="flex justify-center items-center h-12 w-12 rounded-full bg-[#C4D8CF] font-semibold text-[#16423C]">
          {manager.firstName[0]}
          {manager.lastName[0]}
        </div>

        <div>
          <p className="font-semibold text-gray-800">
            {manager.firstName} {manager.lastName}{" "}
          </p>
          <p className="text-sm text-gray-500">{manager.designation} </p>
          <a
            href={`mailto:${manager.email}`}
            className="text-sm text-[#6A9C89] hover:underline"
          >
            {manager.email}{" "}
          </a>
        </div>
      </div>
    </div>
  );
}

function EmployeeDashboard({ data }) {
  return (
    <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-2">
      <ReportingManager manager={data.manager} />

      <div className="rounded-xl border border-[#C4D8CF] bg-white p-5 shadow-sm">
        <SectionHeading title="My Team" link="View Team" to="/team" />

        <div className="divide-y divide-gray-100">
          {data.teammates.map((person) => (
            <PersonRow key={person.id} person={person} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ManagerDashboard({ data }) {
  console.log("Teammates:", data.teammates);
  console.log("Pending Leave Requests:", data.pendingLeaveRequests);
  return (
    <div>
      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* My Team */}
        <div className="rounded-xl border border-[#C4D8CF] bg-white p-5 shadow-sm">
          <SectionHeading title="My Team" link="View Team" to="/team" />

          <div className="divide-y divide-gray-100">
            {data.teammates.map((person) => (
              <PersonRow
                key={person.id}
                person={person} //complete leave request in backend first
              />
            ))}
          </div>
        </div>

        {/* Pending Leave Requests */}
        <div className="rounded-xl border border-[#C4D8CF] bg-white p-5 shadow-sm">
          <SectionHeading
            title="Pending Leave Requests"
            link="View All"
            to="/leave-approvals"
          />

          <div className="space-y-4">
            {data.pendingLeaveRequests.map((request) => (
              <div
                key={request.id}
                className="border-b border-gray-100 pb-3 last:border-0"
              >
                <p className="font-medium text-gray-800">{request.employeeName} </p>
                <p className="text-sm text-gray-500">
                  {request.leaveType} Dates:{request.startDate} - {request.endDate}
                </p>
              </div>
            )).slice(0,2)}
          </div>
        </div>
      </div>

      <div className="mt-6 border border-[#C4D8CF] rounded-xl shadow-sm">
        <ReportingManager manager={data.manager} />
      </div>
    </div>
  );
}

export default function Dashboards() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogout = async() => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (!confirmLogout) {
      return;
    }

    const token = sessionStorage.getItem("token");
    await axios
      .post("https://employee-management-system-wy8m.onrender.com/auth/logout",null, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        console.log(res);
        sessionStorage.removeItem("token");
        navigate("/logout");
      })
      .catch((err) => {
        console.log(err);
      });
  }

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = sessionStorage.getItem("token");
        const response = await axios.get(
          "https://employee-management-system-wy8m.onrender.com/api/employees/dashboard",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        setDashboardData(response.data);
      } catch (err) {
        console.log(err);
        setError("Unable to load data");
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  const isManager = dashboardData?.roles?.includes("MANAGER");

  if (loading) {
    return <p>Loading dashboard...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!dashboardData) {
    return <p>No dashboard data available.</p>;
  }

  const stats = [
    {
      title: "Leave Balance",
      value: dashboardData.stats.leaveBalance,
      icon: CalendarDays,
    },
    {
      title: "Present Days",
      value: dashboardData.stats.presentDays,
      icon: CalendarCheck,
    },
    {
      title: "Pending Leave Requests",
      value: dashboardData.stats.pendingRequests,
      icon: ClipboardList,
    },
    {
      title: "Late Arrivals",
      value: dashboardData.stats.lateArrivals,
      icon: Clock,
    },
  ];

  return (
    <main className="min-h-screen bg-[#F5F8F6] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex justify-between items-start">
          <div className="mb-8">
            <p className="text-sm text-gray-600">{new Date().toLocaleDateString("en-US", { weekday: "long" })}, {new Date().toLocaleDateString("en-CA")}</p>

            <h1 className="mt-2 text-2xl font-bold text-[#16423C] sm:text-3xl">
              Welcome back, {dashboardData.firstName}!
            </h1>

            <p className="mt-2 text-gray-500">
              Here's what's happening with you today.
            </p>
          </div>
          <div onClick={handleLogout} className="mt-6 rounded-lg bg-[#16423C] px-9 py-4 text-sm font-medium text-white hover:bg-[#24584F]">
            <button>Logout</button>
          </div>
        </div>

        {/* Common Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>

        {isManager ? (
          <ManagerDashboard data={dashboardData} />
        ) : (
          <EmployeeDashboard data={dashboardData} />
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/leave"
            className="rounded-lg bg-[#16423C] px-5 py-3 text-sm font-medium text-white hover:bg-[#24584F]"
          >
            Apply for Leave
          </Link>

          <Link
            to="/profile"
            className="rounded-lg border border-[#16423C] px-5 py-3 text-sm font-medium text-[#16423C] hover:bg-[#EAF1ED]"
          >
            View My Profile
          </Link>
        </div>
      </div>
    </main>
  );
}
