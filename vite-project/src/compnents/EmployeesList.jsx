import { useEffect, useState } from "react"
import axios from 'axios'
import { useNavigate } from "react-router-dom";

const EmployeesList = ()=>{

    const [employees, setEmployees] = new useState([]);
    useEffect(()=>{
        axios.get("https://employee-management-system-wy8m.onrender.com/api/employees")
        .then((response)=>{
            setEmployees(response.data);
        })
        .catch((err)=>{
            console.log(err);
        })
    })
    const navigator = useNavigate();
    
    function addNewEmployee (){
        navigator("/add-employee")
    }

    function updateEmployee(id){
        navigator(`/update-employee/${id}`)
    }

    function removeEmployee(id){
        axios.delete(`https://employee-management-system-wy8m.onrender.com/api/employees/${id}`)
        .then((response)=>{

        })
        .catch((err)=>{
            console.log(err);
        })
        navigator("/employees")
    }

    return(
        <div className="2xl:container mx-auto">
            <div className="w-[95%] mx-auto my-5">
                <h2 className="text-center text-4xl font-semibold">LIST OF EMPLOYEES</h2>
                <div className="flex justify-end "> 
                    {/* or can use <Link> tags rather than onClick */}
                    <button className="bg-[#16423C] px-4 py-3 rounded-xl text-white" onClick={addNewEmployee}>+ Add Employee</button>
                </div>
                <table className="my-5 text-center mx-auto border-collapse border-2 px-5 min-w-40 w-[80%]">
                    <thead className="border-collapse border-2 px-5">
                        <tr>
                            <th className="border-collapse border-2 px-5 py-4">Employee ID</th>
                            <th className="border-collapse border-2 px-5">Employee First Name</th>
                            <th className="border-collapse border-2 px-5">Employee Last Name</th>
                            <th className="border-collapse border-2 px-5">Employee Email</th>
                            <th className="border-collapse border-2 px-5">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            employees.map(employee =>{
                                return (
                                    <tr key={employee.id} className="bg-white hover:bg-gray-100">
                                        <td className="border-collapse border-2 px-5 py-3 ">{employee.id}</td>
                                        <td className="border-collapse border-2 px-5 py-3 ">{employee.firstName}</td>
                                        <td className="border-collapse border-2 px-5 py-3 ">{employee.lastName}</td>
                                        <td className="border-collapse border-2 px-5 py-3 ">{employee.email}</td>
                                        <td className="border-collapse border px-5 py-3 flex flex-col gap-2">
                                            <button className="px-3 py-2 ring-1 ring-amber-500 bg-amber-300 rounded-xl" onClick={()=> updateEmployee(employee.id)}>Update</button>
                                            <button className="px-3 py-2 ring-1 ring-red-900 bg-red-600 rounded-xl" onClick={()=> removeEmployee(employee.id)}>Delete</button>
                                        </td>
                                    </tr>
                                )
                            })
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default EmployeesList