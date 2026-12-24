const PasswordRequirement = ({ met, children }) => (
  <div className="flex items-center gap-[9px]">
    <span
      className={`w-[19px] h-[19px] rounded-full flex items-center justify-center text-[12px] transition-colors ${
        met ? "bg-[#C4DAD2] text-[#134639]" : "bg-[#E5EAE8] text-[#9AA9A3]"
      }`}
    >
      {met ? "✓" : "○"}
    </span>

    <span
      className={`text-[13px] text-[#6A817A] ${met ? "text-[#135c4a]" : "text-[#9AA9A3]"}`}
    >
      {children}
    </span>
  </div>
);

export default PasswordRequirement;