import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from "sweetalert2";
import './userdata.css';
import Sidebar from './dashbord/SideBar';
import Topbar from './dashbord/TopBar';

function DataTable() {
    const [data, setData] = useState([]);
    const [search, setSearch] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    }
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);


    useEffect(() => {
        axios.get('http://localhost:8000/applicant')
            .then((response) => {
                setData(response.data);
                setIsLoading(false);
            })
            .catch((error) => {
                console.error('Error fetching data:', error);
                setIsLoading(false);
            });
    }, []);

    const handleReject = (id) => {
        axios.post(`http://localhost:8000/reject/${id}`)
            .then((res) => {
                // alert('Application Rejected Successfully');
                const Toast = Swal.mixin({
                    toast: true,
                    position: "top-end",
                    showConfirmButton: false,
                    timer: 3000,
                    timerProgressBar: true,
                    didOpen: (toast) => {
                        toast.addEventListener("mouseenter", Swal.stopTimer);
                        toast.addEventListener("mouseleave", Swal.resumeTimer);
                    },
                });
                Toast.fire({
                    icon: "Success",
                    title: "Login successfully",
                });
            })
            .catch((error) => {
                console.error('Error rejecting data:', error);
                Swal.fire({
                    icon: "error",
                    title: "try Again....",
                    text: 'Something Wrong',
                });
            });
    };

    const handleApprove = (id) => {
        axios.post(`http://localhost:8000/approve/${id}`)
            .then((res) => {
                alert('Application Approved Successfully');
            })
            .catch((error) => {
                console.error('Error approving data:', error);
            });
    };

    return (
        <>
            {isLoading ? (
                <p>Loading...</p>
            ) : (

                <div className={`app ${isSidebarOpen ? "open" : ""}`}>
                    <Sidebar isOpen={isSidebarOpen} />
                    <Topbar toggleSidebar={toggleSidebar} />

                    <div className="container wrapper">
                        <div className='container'>
                            <div className='row'>
                                <div className='col-md-12 '>
                                    <div>
                                        <input className='my-3 w-50' type="search" placeholder='serach by name ' value={search} onChange={(e) => setSearch(e.target.value)} />
                                    </div>
                                    <table className="table table-striped table-bordered userdataoverflow-scroll" id="formdata">
                                        <th>S.NO</th>
                                        <th>CIN No</th>
                                        <th>Campaign</th>
                                        <th>Company</th>
                                        <th>Form Number</th>
                                        <th>Application Date</th>
                                        <th>State</th>
                                        <th>Applicant Name</th>
                                        <th>Father Name</th>
                                        <th>Mother Name</th>
                                        <th>Father Occupation</th>
                                        <th>Occupation</th>
                                        <th>Date of Birth</th>
                                        <th>Religion</th>
                                        <th>Nationality</th>
                                        <th>Cast Category</th>
                                        <th>Aadhaar</th>
                                        <th>Permanent Address</th>
                                        <th>Mobile No</th>
                                        <th>Relative Mobile No</th>
                                        <th>Email</th>
                                        <th>Education</th>
                                        <th>Status</th>
                                        <th>image</th>
                                        <th>Admin-Action</th>

                                        <tbody>
                                            {data.filter((item) =>
                                                search.toLowerCase() === ''
                                                    ? true
                                                    : item.applicantName.toLowerCase().includes(search.toLowerCase()) ||
                                                    (item.mobileNo && item.mobileNo.toString().toLowerCase().includes(search.toLowerCase())) ||
                                                    (item.formNumber && item.formNumber.toString().toLowerCase().includes(search.toLowerCase()))
                                            ).map((item) => (
                                                <tr key={item.id}>
                                                    <td>{item.id}</td>
                                                    <td>{item.cinNo}</td>
                                                    <td>{item.campaign}</td>
                                                    <td>{item.company}</td>
                                                    <td>{item.formNumber}</td>
                                                    <td>{item.applicationDate}</td>
                                                    <td>{item.state}</td>
                                                    <td>{item.applicantName}</td>
                                                    <td>{item.fatherName}</td>
                                                    <td>{item.motherName}</td>
                                                    <td>{item.fatherOccupation}</td>
                                                    <td>{item.occupation}</td>
                                                    <td>{item.dob}</td>
                                                    <td>{item.religion}</td>
                                                    <td>{item.nationality}</td>
                                                    <td>{item.castCategory}</td>
                                                    <td>{item.aadhaar}</td>
                                                    <td>{item.permanentAddress}</td>
                                                    <td>{item.mobileNo}</td>
                                                    <td>{item.relativeMobileNo}</td>
                                                    <td>{item.email}</td>
                                                    <td>{item.education}</td>
                                                    <td> {item.status === 3 ? (
                                                        <span>deployed</span>
                                                    ) : item.status === 2 ? (
                                                        <span>rejected</span>
                                                    ) : item.status === 1 ? (
                                                        <span>Approved</span>
                                                    ) : (
                                                        <span>Pending</span>
                                                    )}
                                                    </td>
                                                    <td>
                                                        <img src={`http://localhost:8000/images/` + item.image} alt="" width="100" height="100" />
                                                    </td>



                                                    <td>
                                                        <button type="button" className="btn btn-danger bts" onClick={() => handleReject(item.id)}>
                                                            Rejected
                                                        </button>
                                                        <button type="button" className="btn btn-success bts" onClick={() => handleApprove(item.id)}>
                                                            Approved
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
          )
            }
        </>
    );
}

export default DataTable;