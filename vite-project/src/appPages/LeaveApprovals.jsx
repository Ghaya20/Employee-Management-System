import axios from "axios";
import React, { useEffect, useState } from "react";

const LeaveApprovals = () => {
  const [pendingLeaves, setPendingLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(false);

  const token = sessionStorage.getItem("token");

  async function fetchData() {
      await axios
        .get("https://employee-management-system-wy8m.onrender.com/api/leaves/manager/pending", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((res) => {
          setPendingLeaves(res.data);
          setLoading(false);
        })
        .catch((err) => {
          const data = err.response?.data;
          console.log(err.response?.status, data);
          setError(
            typeof data == "string"
              ? data.error
              : "Unable to load pending leave requests",
          );
        });
    }

  //LOAD DATA FROM BACKEND
  useEffect(() => {
    fetchData();
  }, []);

  //APPROVE/REJECTION ACTION
  async function handleAction(leaveId, leaveStatus) {
    setUpdating(true);

    if(!window.confirm(`Are you sure you want this leave request to get ${leaveStatus}?`)){
      setUpdating(false);
      return;
    }
    setLoading(true);
    await axios
      .put(
        `https://employee-management-system-wy8m.onrender.com/api/leaves/manager/pending/${leaveId}`,
        { leaveStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      .then(() => alert(`Leave ${leaveStatus.toLowerCase()} successfully!`))
      .catch((err) => {
        const data = err.response?.data;
        console.log(err.response?.status, data);
        setError(
          typeof data == "string" ? data.error : "Unable to update status",
        );
      })
      .finally(() => {
        fetchData();
        setUpdating(false)
        setLoading(false)
      });
  }

  return (
     <div className="min-h-screen bg-[#E9EFEC] p-5 md:p-8">

      <div className="mx-auto max-w-7xl space-y-6">

        {/* PAGE HEADING */}
        <div>
          <h1 className="text-3xl font-bold text-[#16423C]">
            Approvals
          </h1>

          <p className="mt-1 text-sm text-[#6A8179]">
            {pendingLeaves.length} requests waiting for you
          </p>
        </div>


        {/* ERROR */}
        {error && (
          <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}


        {/* APPROVALS TABLE */}
        <div className="rounded-2xl border border-[#D5E1DC] bg-white p-5 md:p-6">

          {loading ? (

            <div className="flex min-h-60 items-center justify-center">
              <p className="text-sm text-[#16423C]">
                Loading pending requests...
              </p>
            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full min-w-[800px] text-left">

                {/* TABLE HEAD */}
                <thead>
                  <tr className="border-b border-[#D5E1DC] text-[11px] font-semibold uppercase tracking-wide text-[#526B63]">

                    <th className="px-4 py-3">Employee</th>
                    <th className="px-3 py-3">Type</th>
                    <th className="px-3 py-3">Dates</th>
                    <th className="px-3 py-3">Days</th>
                    <th className="px-3 py-3">Reason</th>
                    <th className="px-3 py-3">Action</th>

                  </tr>
                </thead>


                {/* TABLE BODY */}
                <tbody>

                  {pendingLeaves.map((request) => (

                    <tr
                      key={request.id}
                      className="border-b border-[#EDF1EF] transition hover:bg-[#F8FAF9]"
                    >

                      {/* EMPLOYEE */}
                      <td className="px-4 py-3">

                        <div className="flex items-center gap-3">

                          {/* EMPLOYEE INITIALS */}
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#16423C] text-xs font-semibold text-white">

                            {request.employeeName.split("")
                            .map((name)=>name[0])
                            .slice(0,2)
                            .join("")
                            .toUpperCase()}

                          </div>


                          {/* NAME AND DESIGNATION */}
                          <div>
                            <p className="whitespace-nowrap text-[13px] font-semibold text-[#29443D]">
                              {request.employeeName}
                            </p>

                            <p className="whitespace-nowrap text-xs text-[#81938C]">
                              {request.designation}
                            </p>
                          </div>

                        </div>

                      </td>


                      {/* LEAVE TYPE */}
                      <td className="px-3 py-3 text-[13px] capitalize text-[#405B53]">
                        {request.leaveType.toLowerCase()}
                      </td>


                      {/* DATES */}
                      <td className="whitespace-nowrap px-3 py-3 text-[13px] text-[#405B53]">
                        {request.startDate} to {request.endDate}
                      </td>


                      {/* DAYS */}
                      <td className="px-3 py-3 text-[13px] text-[#405B53]">
                        {request.days}
                      </td>


                      {/* REASON */}
                      <td className="max-w-40 truncate px-3 py-3 text-[13px] text-[#405B53]">
                        {request.reason}
                      </td>


                      {/* ACTION BUTTONS */}
                      <td className="px-3 py-3">

                        <div className="flex items-center gap-2">

                          {/* APPROVE */}
                          <button
                            onClick={() =>
                              handleAction(request.id, "APPROVED")
                            }
                            disabled={updating}
                            className="rounded-[10px] bg-[#16423C] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#245B50] disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            Approve
                          </button>


                          {/* REJECT */}
                          <button
                            onClick={() =>
                              handleAction(request.id, "REJECTED")
                            }
                            disabled={updating}
                            className="rounded-[10px] border border-[#526B63] bg-white px-5 py-2.5 text-xs font-semibold text-[#29443D] transition hover:bg-[#E9EFEC] disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            Reject
                          </button>

                        </div>

                      </td>

                    </tr>

                  ))}


                  {/* NO PENDING REQUESTS */}
                  {pendingLeaves.length === 0 && (
                    <tr>
                      <td
                        colSpan="6"
                        className="py-12 text-center text-sm text-[#81938C]"
                      >
                        No pending leave requests.
                      </td>
                    </tr>
                  )}

                </tbody>

              </table>

            </div>

          )}

        </div>

      </div>

    </div>
  )
};

export default LeaveApprovals;
