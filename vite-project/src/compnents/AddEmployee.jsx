import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import FormInput from "./FormInput";

const AddEmployee = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setlastName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });
  const { id } = useParams();
  const navigator = useNavigate();

  useEffect(() => {
    if (id) {
      axios
        .get(`https://employee-management-system-wy8m.onrender.com/api/employees/${id}`)
        .then((response) => {
          setFirstName(response.data.firstName);
          setlastName(response.data.lastName);
          setEmail(response.data.email);
        })
        .catch((err) => {
          console.log(err);
        });
    }
  }, [id]);

  function saveOrUpdateEmployee(e) {
    e.preventDefault();
    if (validateForm()) {
      const employee = { firstName, lastName, email };
      console.log(employee);

      if (id) {
        axios
          .put(`https://employee-management-system-wy8m.onrender.com/api/employees/${id}`, employee)
          .then((response) => {
            console.log(response);
            navigator("/employees");
          });
      } else {
        axios
          .post("https://employee-management-system-wy8m.onrender.com/api/employees", employee)
          .then((response) => {
            console.log(response.data);
            navigator("/employees");
          });
      }
    }
  }

  function validateForm() {
    let valid = true;
    const errorsCopy = { ...errors };

    if (firstName.trim()) {
      errorsCopy.firstName = "";
    } else {
      errorsCopy.firstName = "First name is required";
      valid = false;
    }

    if (lastName.trim()) {
      errorsCopy.lastName = "";
    } else {
      errorsCopy.lastName = "Last name is required";
      valid = false;
    }

    if (email.trim()) {
      errorsCopy.email = "";
    } else {
      errorsCopy.email = "Email is required";
      valid = false;
    }
    setErrors(errorsCopy);
    return valid;
  }

  const pageTitle = id ? "Update Employee" : "Add Employee";

  return (
    <div>
      <div className="2xl:container mx-auto">
        <div className="w-[90%] mx-auto my-6 bg-[#E9EFEC] min-h-[80vh]">
          {/* card */}
          <div className="flex flex-col justify-center items-center">
            <div className="text-white bg-[#16423C] w-130 h-[100px] px-6 py-5 rounded-t-3xl">
              <h2 className="text-2xl font-semibold">{pageTitle}</h2>
              <p className="text-[#C4DAD2]">Fill in the details below</p>
            </div>
            {/* Actual form */}
            <form className="bg-white w-130 rounded-b-3xl flex flex-col px-5 py-5 gap-y-5 shadow-2xl">
              {/* FIRSTNAME */}
              <FormInput
                label={"First Name"}
                placeholder={"Enter Employee First Name"}
                name={"firstName"}
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                error={errors.firstName}
              />

              {/* LASTNAME */}
              <FormInput
                label={"Last Name"}
                placeholder={"Enter Employee Last Name"}
                name={"lastName"}
                value={lastName}
                onChange={(e) => setlastName(e.target.value)}
                error={errors.lastName}
              />

              {/* EMAIL */}
              <FormInput
                label={"Email"}
                placeholder={"Enter Employee Email"}
                name={"email"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={errors.email}
              />

              <div className="flex justify-start">
                <button
                  className="hover:bg-[#1f5b53] text-white py-3 rounded-2xl bg-[#16423C] w-[140px] text-center font-semibold"
                  onClick={saveOrUpdateEmployee}
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddEmployee;
