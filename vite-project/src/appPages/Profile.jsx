import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  LockKeyhole,
  Pencil,
  Camera,
  X,
  Mail,
  Phone,
  MapPin,
  UserRound,
  BriefcaseBusiness,
  Users,
  IdCard,
} from "lucide-react";
import axios from "axios";

const Profile = () => {
  const navigate = useNavigate();

  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [preview, setPreview] = useState("");

  const fetchProfile = async () => {
    const token = sessionStorage.getItem("token");

    return await axios
      .get("https://employee-management-system-wy8m.onrender.com/api/employees/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setProfileData(res.data);
      });
  };

  useEffect(() => {
    fetchProfile()
      .catch((err) => {
        setError(err.response?.data || "Failed to fetch profile details");
        console.log(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#E9EFEC]">
        <p className="text-[#16423C]">Loading profile...</p>
      </div>
    );
  }
  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#E9EFEC]">
        <p className="text-red-600">{typeof error === "string"? error : error.message}</p>
      </div>
    );
  }

  const rolesArr = profileData.roleNames??[];
  const initials = `${profileData.firstName[0]}${profileData.lastName[0]}`;

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file))
    }
  };

  // Close modal
  const handleClose = () => {
    setSelectedFile(null);
    setPreview("");
    setShowEditModal(false);
  };

  // Save profile picture
  const handleSave = async () => {
    if (!selectedFile) {
      handleClose();
      return;
    }
    const formData = new FormData();
    formData.append("file", selectedFile);

    const token = sessionStorage.getItem("token");
    setSaving(true);

    await axios
      .post("https://employee-management-system-wy8m.onrender.com/api/employees/profileImage", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then(() => fetchProfile())
      .then(() => handleClose())
      .catch((err) => {
        console.log(err.response?.status, err.response?.data);
        setError(err.response?.data?.message || "Upload failed");
      })
      .finally(() => {
        setSaving(false);
      });
  };

  return (
    <div className="min-h-screen bg-[#E9EFEC] p-5 sm:p-8">
      <div className="mx-auto max-w-6xl">
        {/* Profile Line */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="text-[#16423C] transition hover:text-[#6A9C89]"
            >
              <ArrowLeft size={28} strokeWidth={2} />
            </button>

            <h1 className="text-2xl font-bold text-[#16423C]">Profile</h1>
          </div>

          <button
            onClick={() => navigate("/change-password")}
            className="flex items-center gap-3 rounded-full bg-[#16423C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#20574E]"
          >
            <LockKeyhole size={18} />
            <span>Change Password</span>
          </button>
        </div>

        {/* Profile Card */}
        <div className="mb-6 flex flex-col items-center gap-6 rounded-3xl border border-[#C4DAD2] bg-white px-8 py-4 sm:flex-row">
          {/* Profile Picture */}
          <div className="relative shrink-0 mx-4">
            {profileData.profileImageUrl ? (
              <img
                src={profileData.profileImageUrl}
                alt="profile"
                className="h-32 w-32 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-30 w-30 items-center justify-center rounded-full bg-[#16423C] text-3xl font-semibold text-white">
                {initials}
              </div>
            )}

            <button
              onClick={() => setShowEditModal(true)}
              className="absolute bottom-0 right-0 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#C4DAD2] bg-white text-[#16423C] transition hover:bg-[#E9EFEC]"
            >
              <Pencil size={20} />
            </button>
          </div>

          {/* Employee Name */}
          <div className="flex-1 border-l-0 border-[#C4DAD2] text-center sm:border-l-2 sm:pl-10 sm:text-left">
            <h2 className="text-3xl font-bold text-[#16423C]">
              {profileData.firstName} {profileData.lastName}
            </h2>

            <p className="mt-1 text-x text-[#6A9C89]">
              {profileData.designation}
            </p>
          </div>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-9 md:grid-cols-2">
          {/* Contact Card */}
          <div className="rounded-3xl border border-[#C4DAD2] bg-white px-7 py-4">
            <div className="mb-7 flex items-center gap-5">
              <div className="flex h-13 w-13 items-center justify-center rounded-full bg-[#C4DAD2] text-[#16423C]">
                <UserRound size={28} fill="currentColor" />
              </div>

              <h2 className="text-xl font-bold text-[#16423C]">Contact</h2>
            </div>

            <div className="space-y-7">
              {/* Email */}
              <div className="flex items-start gap-5">
                <Mail className="mt-1 shrink-0 text-[#16423C]" size={25} />

                <div>
                  <p className="font-semibold text-[#6A9C89]">Email</p>
                  <p className="text-[#16423C] break-all">
                    {profileData.email}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-5">
                <Phone
                  className="mt-1 shrink-0 text-[#16423C]"
                  size={25}
                  fill="currentColor"
                />

                <div>
                  <p className="font-semibold text-[#6A9C89]">Phone</p>
                  <p className="text-[#16423C]">{profileData.phone}</p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-5">
                <MapPin
                  className="mt-1 shrink-0 text-[#16423C]"
                  size={25}
                  fill="currentColor"
                />

                <div>
                  <p className="font-semibold text-[#6A9C89]">Location</p>
                  <p className="text-[#16423C]">{profileData.location}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Work Card */}
          <div className="rounded-3xl border border-[#C4DAD2] bg-white px-7 py-4">
            <div className="mb-6 flex items-center gap-5">
              <div className="flex h-13 w-13 items-center justify-center rounded-full bg-[#C4DAD2] text-[#16423C]">
                <BriefcaseBusiness size={28} fill="currentColor" />
              </div>

              <h2 className="text-xl font-bold text-[#16423C]">Work</h2>
            </div>

            <div className="space-y-7">
              {/* Reports To */}
              <div className="flex items-start gap-5">
                <Users className="mt-1 shrink-0 text-[#16423C]" size={25} />

                <div>
                  <p className="font-semibold text-[#6A9C89]">Reports to</p>
                  <p className="text-[#16423C]">{profileData.managerName}</p>
                </div>
              </div>

              {/* Role */}
              <div className="flex items-start gap-5">
                <IdCard
                  className="mt-1 shrink-0 text-[#16423C]"
                  size={28}
                  strokeWidth={1.8}
                />

                <div>
                  <p className="font-semibold text-[#6A9C89]">Roles</p>
                  {rolesArr.map((role) => (
                    <p key={role} className="text-[#16423C]">
                      {role}{" "}
                    </p>
                  ))}
                </div>
              </div>

              {/* Joined Date */}
              <div className="flex items-start gap-5">
                <BriefcaseBusiness
                  className="mt-1 shrink-0 text-[#16423C]"
                  size={25}
                />

                <div>
                  <p className="font-semibold text-[#6A9C89]">Joined</p>
                  <p className="text-[#16423C]">{profileData.joiningDate?.split("T")[0]}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mail Admin Section */}
        <div className="mt-5 flex flex-col items-center justify-between gap-5 rounded-3xl bg-[#C4DAD2] p-5 sm:flex-row">
          <div className="flex items-center gap-5">
            <Mail size={40} className="shrink-0 text-[#16423C]" />

            <div>
              <h3 className="text-xl font-bold text-[#16423C]">
                Need to request a change?
              </h3>

              <p className="mt-2 text-sm text-[#3F6355]">
                Email the admin for changes to your details (e.g. designation,
                team, etc.).
              </p>
            </div>
          </div>

          <a
            href={`mailto:sec22cb098@sairamtap.edu.in?subject=${encodeURIComponent("Request to update employee details")}&body=${encodeURIComponent(`Hello Admin,
              \n\nI would like to request a change to my employee details.\n\n Employee: ${profileData.firstName}${profileData.lastName}
              \n\nEmail: ${profileData.email}\n\n Requested change:\n\n Thank you`)}`}
            className="flex shrink-0 items-center gap-3 rounded-2xl border-2 border-[#16423C] px-5 py-3 font-semibold text-[#16423C] transition hover:bg-white"
          >
            <Mail size={20} />
            Mail Admin
          </a>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
          <div className="w-full max-w-md rounded-3xl border border-[#C4DAD2] bg-white p-6 shadow-2xl">
            {/* Modal Header */}
            <div className="mb-7 flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#16423C]">Edit Profile</h2>

              <button
                onClick={handleClose}
                className="text-[#16423C] transition hover:text-[#6A9C89]"
                aria-label="Close"
              >
                <X size={24} />
              </button>
            </div>

            {/* Profile Picture Preview */}
            <div className="mb-7 flex items-center justify-center gap-7">
              {preview || profileData.profileImageUrl ? (
                <img
                  src={preview || profileData.profileImageUrl}
                  alt="Profile preview"
                  className="h-22 w-22 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-22 w-22 items-center justify-center rounded-full bg-[#16423C] text-3xl font-semibold text-white">
                  {initials}
                </div>
              )}

              <label className="flex cursor-pointer items-center gap-2 rounded-2xl border border-[#6A9C89] px-5 py-4 text-sm font-semibold text-[#16423C] transition hover:bg-[#E9EFEC]">
                <Camera size={21} />
                Change Photo
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            </div>

            {/* Modal Buttons */}
            <div className="flex justify-end gap-4">
              <button
                onClick={handleClose}
                className="rounded-xl border border-[#6A9C89] px-5 py-2 font-semibold text-[#16423C] transition hover:bg-[#E9EFEC]"
              >
                Cancel
              </button>

              <button
                onClick={handleSave}
                disabled={saving}
                className="rounded-xl bg-[#16423C] px-6 py-2 font-semibold text-white transition hover:bg-[#20574E]"
              >
                {saving ? "Uploading" : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
