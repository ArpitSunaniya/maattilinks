import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../userdata.css'
import { Link, useNavigate } from 'react-router-dom';
import Pheader from './pheader';
import Pfooter from './pfooter';
import { HiOutlineChevronDoubleLeft , HiOutlineChevronDoubleRight} from "react-icons/hi";
import Swal from "sweetalert2";
import { useAuth } from '../../../store/autha';
import Modal from 'react-modal';
import PSidebar from '../../../Common_file/PSidebar';
import ReactPaginate from 'react-paginate';
import {Table, Thead, Tbody, Tr, Th, Td  } from 'react-super-responsive-table';
import 'react-super-responsive-table/dist/SuperResponsiveTableStyle.css';
const customStyles = {
    content: {
        top: '50%',
        left: '50%',
        right: 'auto',
        bottom: 'auto',
        height: '280px',
        transform: 'translate(-45%, -50%)',

    },
    modelform: {

    },
};
const Approved = () => {

    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [data, setData] = useState([]);
    const [itemDetails, setItemDetails] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [companydatas, setCommpanydata] = useState([]);
    const [modalIsOpen, setIsOpen] = useState(false);
    const { adminlogin } = useAuth();
    const [formData, setFormData] = useState({
        applicant_id: '',
        client_id: '',
    });
    const[pageNumber , setPageNumber] = useState(0);
    const userPerPage = 10;
    const navigate = useNavigate();
    const handlechange = (e) => {
        e.preventDefault();
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };
    function closeModal() {
        setIsOpen(false);
    }
    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    }
    useEffect(() => {
        axios.get('https://maattilinks.in/portal/api/get-applications/1')
            .then((response) => {
                setData(response.data);
                setIsLoading(false);
            })
            .catch((error) => {
                console.error('Error fetching data:', error);
                setIsLoading(false);
            });
    }, []);

    const handleDisplay = async (id) => {
        setIsOpen(true);
        console.log(id);
        const userid = { id };
        setFormData({ ...formData, data: id });
        await axios.post('https://maattilinks.in/portal/api/get-user-records', { userid })

            .then((response) => {
                setItemDetails(response.data.records)

            })
            .catch((error) => {
                console.error('Error sending data:', error);
            });
    };

    const handleReject = (id) => {

        const user_id = id;
        const status = 2;
        console.log(id);
        const data = { user_id, status };
        axios.post('https://maattilinks.in/portal/api/change-status', data)
            .then((response) => {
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
                    title: "Rejected successfully",
                });

            })
            .catch((error) => {
                Swal.fire({
                    icon: "error",
                    title: "try Again....",
                    text: 'Something Wrong',
                });
                console.error('Error sending data:', error);
            });
    };

    const fetchItemDetails = async (id) => {

        setIsOpen(true);
        const userid = { id };
        setFormData({ ...formData, applicant_id: id });
        try {
            const response = await axios.post('https://maattilinks.in/portal/api/get-user-records', { userid });
            const company = await axios.get('https://maattilinks.in/portal/api/get-client');
            const cmpy = company.data;
            setCommpanydata(cmpy.records);

            setItemDetails(response.data.records);
        } catch (error) {
            console.error(error);
        }
    }

    const handelDeploy = async (e) => {
        e.preventDefault();
        closeModal();
        const { client_id, applicant_id } = formData;
        try {
            const response = await axios.post(`https://maattilinks.in/portal/api/deploy-client`, { client_id, applicant_id })
            console.log("delpoyid", response)
            const data = response.data
            const record = data.records;
            console.log(record);
            if (data.error === true) {
                const Toast = Swal.mixin({
                    toast: true,
                    position: "top-end",
                    padding: "20px",
                    showConfirmButton: false,
                    timer: 3000,
                    timerProgressBar: true,
                    didOpen: (toast) => {
                        toast.addEventListener("mouseenter", Swal.stopTimer);
                        toast.addEventListener("mouseleave", Swal.resumeTimer);
                    },
                });
                Toast.fire({
                    icon: "success",
                    text: response.data.message,
                    title: "Deploy is successfully",
                });

                navigate("/deployeduser")
            } else {
                Swal.fire({
                    icon: "error",
                    title: "try Again....",
                    text: 'Something Wrong',
                });
            }
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "try Again....",
                text: 'Something Wrong',
            });
            console.log("server error : ", error)
        }
    };
    if (!adminlogin) {
        navigate('/');
    }
    const pageCount = Math.ceil(data.length/userPerPage);
    const offset = pageNumber * userPerPage;
    return (
        <>
            <Pheader />

            <div className='fbody'>
                <Modal
                    isOpen={modalIsOpen}

                    onRequestClose={closeModal}
                    style={customStyles}
                    contentLabel="Details Modal"
                >
                    <div id='fbd'>
                        <button id="btncrs" onClick={closeModal}>x</button>

                        {itemDetails ? (
                            <div>
                                <h2>Application  Details</h2>
                                <p> <strong>Name:</strong> {itemDetails.applicantName}</p>
                                <p><strong>Email:</strong> {itemDetails.email}</p>
                                <p><strong>Mobile:</strong> {itemDetails.mobileNo}</p>
                                <p><strong>Address:</strong> {itemDetails.permanentAddress}</p>
                            </div>
                        ) : (
                            <p>Loading item details...</p>

                        )}
                        <form className='modelform' onSubmit={handelDeploy}>

                            <div>
                                <select
                                    class="form-select"
                                    aria-label="Default select example"
                                    name="client_id"
                                    onChange={handlechange}
                                >
                                    <option selected>Select Company</option>
                                    {companydatas &&
                                        companydatas.map((v, i) => (
                                            <option value={v.id} key={i}>
                                                {v.company}
                                            </option>
                                        ))}
                                </select>
                            </div>
                            <div className='sbt'>
                                <button type='submit'>Submit</button>
                            </div>
                        </form>
                    </div>
                </Modal>

            </div>

            <div className='fbody'>
                <Modal
                    isOpen={modalIsOpen}
                    onRequestClose={closeModal}
                    style={customStyles}
                    contentLabel="Details Modal"
                > <div id='fbd'>
                        <button id='btncrs' onClick={closeModal}>X</button>
                    </div>
                    {itemDetails ? (
                        <div>
                            <p> <strong>CIN No:</strong> {itemDetails.cinNo}</p>
                            <p> <strong>Campaign:</strong> {itemDetails.campaign}</p>
                            <p> <strong>Company:</strong> {itemDetails.company}</p>
                            <p> <strong>Form Number:</strong> {itemDetails.formNumber}</p>
                            <p> <strong>Application Date:</strong>{itemDetails.applicationDate}</p>
                            <p> <strong>State:</strong> {itemDetails.state}</p>
                            <p> <strong>Applicant Name:</strong> {itemDetails.applicantName}</p>
                            <p><strong>Gender:</strong>{itemDetails.gender}</p>
                            <p> <strong>Father Name:</strong> {itemDetails.fatherName}</p>
                            <p> <strong>Mother Name:</strong> {itemDetails.motherName}</p>
                            <p> <strong>Father Occupation:</strong> {itemDetails.fatherOccupation}</p>
                            <p> <strong>Date of Birth:</strong>{itemDetails.dob}</p>
                            <p> <strong>Religion:</strong> {itemDetails.relegion}</p>
                            <p> <strong>Nationality:</strong> {itemDetails.nationality}</p>
                            <p> <strong>Cast Category:</strong> {itemDetails.castCategory}</p>
                            <p> <strong>Aadhaar:</strong> {itemDetails.aadhaar}</p>
                            <p> <strong>Permanent Address:</strong> {itemDetails.permanentAddress}</p>
                            <p> <strong>Mobile No:</strong>{itemDetails.mobileNo}</p>
                            <p> <strong>Relative Mobile No:</strong>{itemDetails.relativeMobileNo}</p>
                            <p> <strong>Email:</strong> {itemDetails.email}</p> 
                            <p> <strong>Education:</strong> {itemDetails.education}</p>
                            <p><strong>Work Experience:</strong>{itemDetails.workExperience}</p>
                        </div>
                    ) : (
                        <p>Loading item details...</p>

                    )}

                </Modal>
            </div>

            <div className="d-flex" id="wrapper">
                {/* Sidebar */}
                <PSidebar  />
                {/* /#sidebar-wrapper */}
                {/* Page Content */}
                <div id="page-content-wrapper">
                    <div className="container-fluid px-4">
                        <div className="row g-3 my-2 maindiv">
                            <div className="col-md-12">

                                <Table className="table table-striped  table-bordered userdata" id="formdata">
                                    <Thead>
                                        <Tr>
                                            <Th>S.NO</Th>
                                            <Th>CIN No</Th>
                                            <Th>Campaign</Th>
                                            <Th>Company</Th>
                                            <Th>Form Number</Th>
                                            <Th>Application Date</Th>
                                            <Th>State</Th>
                                            <Th>Applicant Name</Th>
                                            <Th>Gender</Th>
                                            <Th>Father Name</Th>
                                            <Th>Mother Name</Th>
                                            <Th>Father Occupation</Th>
                                            <Th>Date of Birth</Th>
                                            <Th>Religion</Th>
                                            <Th>Nationality</Th>
                                            <Th>Cast Category</Th>
                                            <Th>Aadhaar</Th>
                                            <Th>Permanent Address</Th>
                                            <Th>Mobile No</Th>
                                            <Th>Relative Mobile No</Th>
                                            <Th>Email</Th>
                                            <Th>Education</Th>
                                            <Th>work Experience</Th>
                                            <Th>Status</Th>
                                            <Th>Action</Th>
                                        </Tr>
                                    </Thead>
                                    <Tbody>
                                        {data
                                        .slice(offset, offset + userPerPage)
                                        .map((item,index) => (
                                            <Tr key={item.id}>
                                                <Td>{offset + index+ 1}</Td>
                                                <Td>{item.cinNo}</Td>
                                                <Td>{item.campaign}</Td>
                                                <Td>{item.company}</Td>
                                                <Td>{item.formNumber}</Td>
                                                <Td>{item.applicationDate}</Td>
                                                <Td>{item.state}</Td>
                                                <Td>{item.applicantName}</Td>
                                                <Td>{item.gender}</Td>
                                                <Td>{item.fatherName}</Td>
                                                <Td>{item.motherName}</Td>
                                                <Td>{item.fatherOccupation}</Td>
                                                <Td>{item.dob}</Td>
                                                <Td>{item.relegion}</Td>
                                                <Td>{item.nationality}</Td>
                                                <Td>{item.castCategory}</Td>
                                                <Td>{item.aadhaar}</Td>
                                                <Td>{item.permanentAddress}</Td>
                                                <Td>{item.mobileNo}</Td>
                                                <Td>{item.relativeMobileNo}</Td>
                                                <Td>{item.email}</Td>
                                                <Td>{item.education}</Td>
                                                <Td>{item.workExperience}</Td>
                                                <Td><b>Approved</b></Td>
                                                <Td>

                                                    <button type="button" className=" btn btn-primary bts" id="btns" onClick={() => fetchItemDetails(item.id)}> Deploy
                                                        {/* <Link to={`/deploy`}></Link> */}
                                                    </button>

                                                    <button type="button" className="btn btn-danger bts" onClick={() => handleReject(item.id)}>Rejected
                                                        <Link to={`/Rejected`}></Link>
                                                    </button>
                                               
                                                    <button id='i' type="button" className="btn btn-success bts" onClick={() => handleDisplay(item.id)}>
                                                        <i class="fa fa-eye" aria-hidden="true"></i>
                                                    </button>
                                                </Td>
                                            </Tr>
                                        ))}
                                    </Tbody>
                                </Table>
                                                                            {/* pagination */}
                                    <ReactPaginate
                                    previousLabel={<><HiOutlineChevronDoubleLeft /> Previous</>}
                                    nextLabel={<>Next <HiOutlineChevronDoubleRight /></>}
                                    pageCount={pageCount}
                                    onPageChange={(selectedPage) => setPageNumber(selectedPage.selected)}
                                    containerClassName={'pagination'}
                                    previousLinkClassName={'pagination__link'}
                                    nextLinkClassName={'pagination__link'}
                                    disabledClassName={'pagination__link--disabled'}
                                    activeClassName={'pagination__link--active'}
                                />
                            </div>

                        </div>
                    </div>
                </div>
            </div>

            <Pfooter />
        </>
    );
}

export default Approved;
