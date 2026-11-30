import {AlertCircle} from "lucide-react"

function FormInput({label, placeholder, name, value, onChange, error}){
    return(
      <div className="flex flex-col gap-y-2">
        <label className="font-semibold">{label} </label>
        {/* INPUT */}
        <div className="relative">
          <input
            type="text"
            placeholder={placeholder}
            name={name}
            value={value}
            onChange={onChange}
            className={`ring-1 py-2.5 w-full px-2 rounded-xl ${error ? "ring-red-800" : "ring-[#6A9C89]"}`}
          />
          {error && (
            <AlertCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-red-800" />
          )}
        </div>

        {error && <p className="text-red-800 text-sm">{error} </p>}
      </div>
    )
  }
export default FormInput;