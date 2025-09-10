//import bootstap css and js files
import './App.css';
import Navbar from './components/Navbar';
// import required hooks
import { useEffect,useState } from 'react';
// import the required api function
import { fetchEmployees } from './api';
// import the component to list Employees
import EmployeeTable from './components/EmployeeTable';

import { Routes, Route } from "react-router-dom";

import EmployeesPage from "./pages/EmployeesPage";
import DepartmentsPage from "./pages/DepartmentsPage";
import LoginPage from "./pages/LoginPage";
import SignUpPage from './pages/SignUpPage';


function App() {
  // create useState hooks for setting employee list and loading event and error event
  const [data,setEmployees]=useState([]);
  const [loading,setLoading]=useState([false]);
  const [error,setError]=useState(null);

  // create an async loader to call fetchEmployees api helper and handle its state
  //using the useEffect hook, call an async fn to load employees
  useEffect(()=>{
    loadEmployees();
  },[]);

  //define the loadEmployees() async fn
  const loadEmployees=async()=>{
    try{
      setLoading(true);
      setError(null);
      const data=await fetchEmployees();
      setEmployees(Array.isArray(data)?data:[])//if valid array,save it or save a blank list[]
    } catch(err){
      // if any error,set the error value using setError()
      setError("Failed to load employees");
    }finally{
      setLoading(false);
    }
  };
  const handleDelete = (employeeToDelete) => {
  const confirmDelete = window.confirm(`Are you sure you want to delete ${employeeToDelete.EmployeeName}?`);
  if (confirmDelete) {
    // Filter out the employee from the data
    setEmployees((prevEmployees) =>
      prevEmployees.filter((emp) => emp.EmployeeID !== employeeToDelete.EmployeeID)
    );
  }
  };
  return (
    <>
      <Navbar/>
      <Routes>
      {/* Default route shows employees */}
      <Route path="/" element={<EmployeesPage />} />
      {/* Departments route */}
      <Route path="/departments" element={<DepartmentsPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      </Routes>
      {/* <div className="container my-4">
      <h2>Employees</h2>
      {loading && <div className="alert alert-info">Loading...</div>}
      {error && <div className="alert alert-danger">{String(error)}</div>}
      <EmployeeTable data={data} onEdit={(emp) => alert("Edit clicked for " + emp.EmployeeName)}
      onDelete={handleDelete} />
      </div> */}
  </>
  )
}
export default App