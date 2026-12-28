import axios from "axios";
import { useEffect, useState } from "react";

const LeaveApplication = () => {
  const [leaveType, setLeaveType] = useState("ANNUAL");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");
  const [leaveBalance, setLeaveBalance] = useState(null);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchData = async () => {
    const token = sessionStorage.getItem("token");

      const balance = await axios.get(
        "https://employee-management-system-wy8m.onrender.com/api/leaves/balance",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const history = await axios.get(
        "https://employee-management-system-wy8m.onrender.com/api/leaves/my-leave-history",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setLeaveBalance(balance.data);
      setRequests(history.data);
  };

  useEffect(() => {
   Promise.resolve()
    .then(() => fetchData())
    .catch((err) => {
      const data = err.response?.data
      console.log(err.response?.status,data);
      setError(data.error || "Unable to load leave information.");
    })
    .finally(() => {
      setLoading(false);
    });
  }, []);

  //APPROVED/PENDING/REJECTED STATUS STYLES (TAILWIND CSS)
  const getStatusStyle = (status) => {
    switch (status) {
      case "APPROVED":
        return "bg-[#16423C] text-white";
      case "PENDING":
        return "bg-[#C4DAD2] text-[#16423C]";
      case "REJECTED":
        return "border border-[#6A9C89] text-[#16423C]";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  //LEAVEBALANCE CARDS
  const balanceCards = leaveBalance? [
    {
      type: "Annual",
      total: leaveBalance.annualTotal,
      used: leaveBalance.annualUsed,
      remaining: leaveBalance.annualBalance,
    },
    {
      type: "Casual",
      total: leaveBalance.casualTotal,
      used: leaveBalance.casualUsed,
      remaining: leaveBalance.casualBalance,
    },
    {
      type: "Sick",
      total: leaveBalance.sickTotal,
      used: leaveBalance.sickUsed,
      remaining: leaveBalance.sickBalance,
    },
  ] : [];

  //WORKING DAYS
  const calculateWorkingDays = (start, end) => {
    let count = 0;
    const current = new Date(`${start}T00:00:00`);
    const last = new Date(`${end}T00:00:00`);

    while (current <= last) {
      const day = current.getDay();

      if (day !== 0 && day !== 6) {
        count++;
      }

      current.setDate(current.getDate() + 1);
    }

    return count;
  };

  //SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = sessionStorage.getItem("token");
    setLoading(true);
    if (!startDate || !endDate) {
      alert("Please select both dates.");
      setLoading(false);
      return;
    }

    if (endDate < startDate) {
      alert("End date cannot be before start date.");
      setLoading(false);
      return;
    }

    const days = calculateWorkingDays(startDate, endDate);

    if (days === 0) {
      alert("Please select at least one working day.");
      setLoading(false);
      return;
    }

    await axios
      .post("https://employee-management-system-wy8m.onrender.com/api/leaves/apply-leave",{
        leaveType,
        startDate,
        endDate,
        reason
      },
        {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then(() => {
        alert("Leave applied successfully!");
        fetchData()
        setError("")
      })
      .catch((err) => {
      const data = err.response?.data
      console.log(err.response?.status,data);
      setError(data.error || "Failed to submit");
    })
      .finally(() => setLoading(false));

    setStartDate("");
    setEndDate("");
    setReason("");
    setLeaveType("ANNUAL");
  };

  //HERE STARTS THE PAGE
  return (
    <div className="min-h-screen bg-[#E9EFEC] p-5 md:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Page heading */}
        <div>
          <h1 className="text-3xl font-bold text-[#16423C]">Apply for leave</h1>
          <p className="mt-1 text-sm text-[#6A8179]">
            Request time off and track your requests
          </p>
        </div>
        {loading && (
          <div className="flex min-h-screen items-center justify-center bg-[#E9EFEC]">
            <p className="text-[#16423C]">Loading...</p>
          </div>
        )}

        {error && (
          <div className="flex items-center justify-center bg-[#E9EFEC]">
            <p className="text-red-600">{error}</p>
          </div>
        )}

        {/* Leave balance cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {balanceCards.map((balance) => (
            <div
              key={balance.type}
              className="rounded-xl border border-[#D5E1DC] bg-white p-5 shadow-sm"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-[#6A8179]">
                {balance.type}
              </p>

              <h2 className="mt-2 text-3xl font-bold text-[#16423C]">
                {balance.remaining}
              </h2>

              <p className="mt-1 text-sm text-[#81938C]">days left</p>

              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#E9EFEC]">
                <div
                  className="h-full rounded-full bg-[#16423C]"
                  style={{
                    width: `${(balance.remaining / balance.total) * 100}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Form and request history */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Request leave form */}
          <div className="rounded-xl border border-[#D5E1DC] bg-white p-5 md:p-6">
            <h2 className="mb-5 text-lg font-semibold text-[#16423C]">
              Request leave
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Leave type */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#38564D]">
                  Leave type
                </label>

                <select
                  value={leaveType}
                  onChange={(e) => setLeaveType(e.target.value)}
                  className="w-full rounded-lg border border-[#AFC4BA] bg-white px-3 py-3 text-sm text-[#24483E] outline-none transition focus:border-[#16423C] focus:ring-2 focus:ring-[#C4DAD2]"
                >
                  <option value="ANNUAL">Annual</option>
                  <option value="SICK">Sick</option>
                  <option value="CASUAL">Casual</option>
                </select>
              </div>

              {/* Start date */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#38564D]">
                  From
                </label>

                <input
                  type="date"
                  value={startDate}
                  min={new Date().toISOString().split("T")[0]}
                  //newDate returns 2026-12-21T16:30:00.000Z, so v split at T and choose the first part which only has the date
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                  className="w-full rounded-lg border border-[#AFC4BA] px-3 py-3 text-sm text-[#24483E] outline-none transition focus:border-[#16423C] focus:ring-2 focus:ring-[#C4DAD2]"
                />
              </div>

              {/* End date */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#38564D]">
                  To
                </label>

                <input
                  type="date"
                  value={endDate}
                  min={startDate || new Date().toISOString().split("T")[0]}
                  onChange={(e) => setEndDate(e.target.value)}
                  required
                  className="w-full rounded-lg border border-[#AFC4BA] px-3 py-3 text-sm text-[#24483E] outline-none transition focus:border-[#16423C] focus:ring-2 focus:ring-[#C4DAD2]"
                />
              </div>

              {/* Reason */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#38564D]">
                  Reason{" "}
                  <span className="font-normal text-[#81938C]">(Optional)</span>
                </label>

                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  rows="4"
                  maxLength={500}
                  placeholder="Optional note for your manager..."
                  className="w-full resize-y rounded-lg border border-[#AFC4BA] px-3 py-3 text-sm text-[#24483E] outline-none transition focus:border-[#16423C] focus:ring-2 focus:ring-[#C4DAD2]"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full rounded-lg bg-[#16423C] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#245B50] active:scale-[0.99]"
              >
                Submit request
              </button>
            </form>
          </div>

          {/* My requests */}
          <div className="rounded-xl border border-[#D5E1DC] bg-white p-5 md:p-6">
            <h2 className="mb-5 text-lg font-semibold text-[#16423C]">
              My requests
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[430px] text-left">
                <thead>
                  <tr className="border-b border-[#E5ECE8] text-xs font-semibold uppercase tracking-wide text-[#81938C]">
                    <th className="px-2 py-3">Dates</th>
                    <th className="px-2 py-3">Type</th>
                    <th className="px-2 py-3">Days</th>
                    <th className="px-2 py-3">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {requests.map((request) => (
                    <tr
                      key={request.id}
                      className="border-b border-[#EDF1EF] last:border-0"
                    >
                      <td className="whitespace-nowrap px-2 py-4 text-sm text-[#456158]">
                        {request.startDate}-{request.endDate}
                      </td>

                      <td className="px-2 py-4 text-sm text-[#456158]">
                        {request.leaveType}
                      </td>

                      <td className="px-2 py-4 text-sm text-[#456158]">
                        {request.days}
                      </td>

                      <td className="px-2 py-4">
                        <span
                          className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(request.leaveStatus)}`}
                        >
                          {request.leaveStatus.charAt(0) +
                            request.leaveStatus.slice(1).toLowerCase()}
                        </span>
                      </td>
                    </tr>
                  ))}

                  {requests.length === 0 && (
                    <tr>
                      <td
                        colSpan="4"
                        className="py-10 text-center text-sm text-[#81938C]"
                      >
                        You haven't submitted any leave requests yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeaveApplication;
