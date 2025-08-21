import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Pheader from './pheader';
import Pfooter from './pfooter';
//import { useAuth } from '../../../store/autha';
import Modal from 'react-modal';
import { HiOutlineChevronDoubleLeft , HiOutlineChevronDoubleRight} from "react-icons/hi";
import { FaSearchengin } from "react-icons/fa";
import { Table, Thead, Tbody, Tr, Th, Td } from 'react-super-responsive-table';
import 'react-super-responsive-table/dist/SuperResponsiveTableStyle.css';
import Reactpaginate from 'react-paginate'
import PSidebar from '../../../Common_file/PSidebar';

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

const Profileview = () => {
   // const { portallogout } = useAuth();
    const [data, setData] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [modalIsOpen, setIsOpen] = useState(false);
    const [itemDetails, setItemDetails] = useState('');
    const [formData, setFormData] = useState();
    const [pageNumber, setPageNumber] = useState(0);
    const userPerPage = 10;
    function closeModal() {
        setIsOpen(false);
    }

    useEffect(() => {
        const fetchData = async () => {
            try {
                const result = await axios.get('https://maattilinks.in/portal/api/get-applications')
                setData(result.data)
                console.log(result)
            } catch (error) {
                console.error(error);
            }
        };
        fetchData();
    }, [])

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

    const handleFilter = (e) => {
        setSearchTerm(e.target.value);
    };
    const pageCount = Math.ceil(data.length / userPerPage);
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
                            <p><strong>Work Experince:</strong>{itemDetails.workExperience}</p>
                        </div>
                    ) : (
                        <p>Loading item details...</p>

                    )}

                </Modal>
            </div>
            {/* Sidebar */}
            <div className="d-flex" id="wrapper">
                <PSidebar />

                <div id="page-content-wrapper">
                    <div className="container-fluid px-2">
                        <div className="row my-2 maindiv">
                            <div className="col-md-12">
                                <div id='src'>
                                    <label>
                                        <div id='sr'><FaSearchengin /></div>
                                    </label>
                                    <input
                                        type="search"
                                        value={searchTerm}
                                        onChange={handleFilter}
                                        placeholder="Search Applicants"
                                    /></div>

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
                                                <Th>Admin_Action</Th>
                                            </Tr>
                                        </Thead>
                                        <Tbody>
                                            {data && data.filter((item) =>
                                                Object.values(item).some(
                                                    (value) =>
                                                        typeof value === 'string' &&
                                                        value.toLowerCase().includes(searchTerm.toLowerCase())
                                                )
                                            )
                                                .slice(offset, offset + userPerPage)
                                                .map((item, index) => (
                                                    <Tr key={item.id}>
                                                        <Td>{offset + index + 1}</Td>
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
                                                        <Td>
                                                            <button id='i' type="button" className="btn btn-success bts" onClick={() => handleDisplay(item.id)}>
                                                                <i class="fa fa-info" aria-hidden="true"></i>
                                                            </button>
                                                        </Td>
                                                    </Tr>
                                                ))}
                                        </Tbody>

                                    </Table>
                                    {/* pagination */} 
                                    <div className='pagination'>
                                    <Reactpaginate 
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
                </div>
            </div>
            <Pfooter />
        </>
    )

};
export default Profileview;