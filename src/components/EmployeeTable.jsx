//List of props:
//data- is the array of employee objects sent from the App.jsx
//onEdit- the call back fn will be called when edit option is clicked
//onDelete- the call back fn will be called when delete option is clicked
export default function EmployeeTable({data,onEdit,onDelete}){
    return(
        <div className="card shadow-sm">
            <div className="card-body">
                <h5 className="card-title mb-3">Employees List</h5>
                <table className="table table-striped align-middle">
                    <thead>
                        <tr>
                            <th>Emp Id</th>
                            <th>Emp Name</th>
                            <th>Designation</th>
                            <th>Department</th>
                            <th>Date Of Joining</th>
                            <th>Contact Details</th>
                            <th>Is Active</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* if data is valid and have atleast one record then proceed */}
                        {/* here we will dynamically generating the rows for each employee */}
                        {data && data.length>0?(
                            // map the data array for each row
                            data.map((emp,idx)=>(
                                // give a key to the row,if emp id is available use it give the index
                                <tr key={emp.EmployeeId ?? idx}>
                                    <td>{emp.EmployeeId ?? idx+1}</td>
                                    <td>{emp.EmployeeName}</td>
                                    <td>{emp.Designation}</td>
                                    <td>{emp.departments.DepartmentName}</td>
                                    <td>{emp.DateOfJoining}</td>
                                    <td>{emp.Contact}</td>
                                    <td>{emp.IsActive? "Yes":"No"}</td>
                                    <td>
                                        <div className="d-flex justify-content-end gap-2">
                                            <button className="btn btn-sm btn-outline-primary"
                                            onClick={()=>onEdit(emp)}>Edit</button>
                                            <button className="btn btn-sm btn-outline-danger"
                                            onClick={()=>{if (confirm("Do you really want to Delete?"))
                                            onDelete(emp.EmployeeId)}}>Delete</button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ):(
                            <tr>
                                <td colSpan="8" className="text-center py-4">No records</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}