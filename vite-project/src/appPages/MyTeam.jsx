import { useEffect, useState } from "react";
import axios from "axios";
import { Users, Search, Mail, ExternalLink } from "lucide-react";

const designations = [
  "All",
  "Frontend Developer",
  "Backend Developer",
  "QA Tester",
];

const MyTeam = () => {
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDesignation, setSelectedDesignation] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch team members
  useEffect(() => {
    const fetchTeam = async () => {
      const token = sessionStorage.getItem("token");

      await axios
        .get("https://employee-management-system-wy8m.onrender.com/api/employees/team", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((res) => {
          setEmployees(res.data);
        })
        .catch((err) => {
          console.error(err);
          setError("Failed to load team members.");
        })
        .finally(() => {
          setLoading(false);
        });
    };

    fetchTeam();
  }, []);

  // Array of filtered employees
  const filteredEmployees = employees.filter((employee)=>{
    const fullName = `${employee.firstName || ""} ${employee.lastName || ""}`.trim();

    const matchesSearch = fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (employee.designation || "").toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDesignation = selectedDesignation === "All" ||
    employee.designation===selectedDesignation;

    return matchesSearch && matchesDesignation;
  })

  // Generate initials
  const getInitials = (employee) => {
    return `${employee.firstName[0]}${employee.lastName[0]}`.toUpperCase();
  };

  return (
    <div className="min-h-screen bg-[#E9EFEC] px-6 py-8 md:px-10">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-5">
          <Users size={52} className="text-[#16423C]" />

          <div className="border-l-2 border-[#6A9C89] pl-5">
            <h1 className="text-3xl font-bold text-[#16423C]">My Team</h1>

            <p className="text-[#6A9C89]">Connect with your teammates</p>
          </div>
        </div>
        
        <div className="relative w-full md:w-96">
          <Search
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#16423C]"
          />

          <input
            type="text"
            placeholder="Search by name or designation..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-2xl border border-[#6A9C89] bg-white py-3 pl-12 pr-4 text-sm text-[#16423C] outline-none focus:ring-2 focus:ring-[#6A9C89]"
          />
        </div>
      </div>

      {/* Designation Filters */}
      <div className="mt-9 flex flex-wrap gap-3 border-b border-[#C4DAD2] pb-4">
        {designations.map((designation) => (
          <button
            key={designation}
            onClick={() => setSelectedDesignation(designation)}
            className={`rounded-full border px-6 py-3 text-sm font-medium transition ${
              selectedDesignation === designation
                ? "border-[#16423C] bg-[#16423C] text-white"
                : "border-[#C4DAD2] bg-transparent text-[#16423C] hover:bg-[#C4DAD2]"
            }`}
          >
            {designation}
          </button>
        ))}
      </div>

      {/* Employee Cards */}
      <div className="mt-8">
        {loading ? (
          <p className="py-10 text-center text-[#16423C]">
            Loading team members...
          </p>
        ) : error ? (
          <p className="py-10 text-center text-red-600">{error}</p>
        ) : filteredEmployees.length === 0 ? (
          <p className="py-10 text-center text-[#6A9C89]">
            No team members found.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredEmployees.map((employee) => {
              const fullName =
                `${employee.firstName || ""} ${employee.lastName || ""}`.trim();

              return (
                <div
                  key={employee.id}
                  className="rounded-3xl border border-[#D8E5DF] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  {/* Employee Details */}
                  <div className="flex items-center gap-4">
                    {/* Initials Avatar */}
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#16423C] text-2xl font-semibold text-white">
                      {getInitials(employee)}
                    </div>

                    <div className="min-w-0">
                      <h2 className="truncate text-xl font-semibold text-[#16423C]">
                        {fullName}
                      </h2>

                      <p className="mt-1 text-[#6A9C89]">
                        {employee.designation}
                      </p>
                    </div>
                  </div>

                  {/* Email Section */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2EBE6] pt-4">
                    <a
                      href={`mailto:${employee.email}`}
                      className="flex min-w-0 items-center gap-2 text-sm text-[#52646A] hover:text-[#16423C]"
                    >
                      <Mail size={19} className="shrink-0" />
                      <span className="truncate">{employee.email}</span>
                    </a>

                    <a
                      href={`mailto:${employee.email}`}
                      className="flex shrink-0 items-center gap-2 rounded-full bg-[#D6E9E2] px-5 py-3 font-medium text-[#16423C] transition hover:bg-[#C4DAD2]"
                    >
                      <ExternalLink size={18} />
                      Mail
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyTeam;
