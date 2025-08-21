import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../userdata.css'
import Pheader from './pheader';
import Pfooter from './pfooter';
import {Link} from 'react-router-dom';
import Swal from "sweetalert2";
import { useAuth } from '../../../store/autha';
import { useNavigate } from 'react-router-dom';
import Modal from 'react-modal';
import PSidebar from '../../../Common_file/PSidebar';
import { HiOutlineChevronDoubleLeft , HiOutlineChevronDoubleRight} from "react-icons/hi";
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
};

const Pending = () => {
    const { adminlogin } = useAuth();
    const [data, setData] = useState([]);
     const [modalIsOpen, setIsOpen] = useState(false);
    const [formData, setFormData] = useState();
    const [itemDetails, setItemDetails] = useState('');
    const [pageNumber, setPageNumber] = useState(0);
    const userPerPage = 10;
    const navigate = useNavigate();
    function closeModal() {
        setIsOpen(false);
    }

    useEffect(() => {
        axios.get('https://maattilinks.in/portal/api/get-applications/0')
            .then((response) => {
                setData(response.data);

            })
            .catch((error) => {
                console.error('Error fetching data:', error);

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
                //alert('Successfully removed');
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
                console.log(response);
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

    const handleApprove = (id) => {

        const user_id = id;
        const status = 1;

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
                    icon: "success",
                    title: "Approved successfully",
                });

            })
        navigate('/approved')
            .catch((error) => {
                console.error('error sending data', error);
                Swal.fire({
                    icon: "error",
                    title: "try Again....",
                    text: 'Something Wrong',
                });

            });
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
                            <p> <strong>Work Experience</strong>{itemDetails.workExperience}</p>
                        </div>
                    ) : (
                        <p>Loading item details...</p>

                    )}

                </Modal>
            </div>

            {/* Sidebar */}
            <div className="d-flex" id="wrapper">
                {/* /#sidebar-wrapper */}
                <PSidebar />
                <div id="page-content-wrapper">
                    <div className="container-fluid px-2">
                        <div className="row my-2 maindiv">
                            <div className="col-md-12">
                                <div className='table table-responsive'>
                                    <Table className="table table-striped table-bordered userdata" id="formdata" >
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
                                                <Th>Admin_Action</Th>
                                            </Tr>
                                        </Thead>
                                        <Tbody>
                                            {data
                                            .slice (offset, offset + userPerPage)
                                            .map((item,index) => (

                                                <Tr key={item.id}>
                                                    <Td>{ offset +index + 1}</Td>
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
                                                    <Td><b>Pending</b></Td>
                                                    <Td>
                                                        <button type="button" className="btn btn-danger bts" onClick={() => handleReject(item.id)}>Rejected
                                                            <Link to={'/Rejected'}>
                                                            </Link>
                                                        </button>
                                                        <button type="button" className="btn btn-success bts" onClick={() => handleApprove(item.id)}>Approved
                                                            <Link to={'/Approved'}></Link>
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
                            </div></div></div>

                </div>
            </div>
            <Pfooter />
        </>
    )
}

export default Pending;