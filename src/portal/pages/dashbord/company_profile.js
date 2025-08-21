import React, { useEffect, useState } from 'react'
import Swal from 'sweetalert2';
import axios from 'axios';
import Pheader from './pheader';
import Pfooter from './pfooter';
import PSidebar from '../../../Common_file/PSidebar';
import Modal from 'react-modal';
import { HiOutlineChevronDoubleLeft , HiOutlineChevronDoubleRight} from "react-icons/hi";
import ReactPaginate from 'react-paginate';
import { Table, Thead, Tbody, Tr, Th, Td } from 'react-super-responsive-table';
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

function Company_profile() {
    const [company, setCompany] = useState('');
    const [modalIsOpen, setIsOpen] = useState(false);
    const [companyData, setCompanyData] = useState('');
    const [pageNumber, setPageNumber] = useState(0);
    const userPerPage = 10;
    function closeModal() {
        setIsOpen(false);
    }
    useEffect(() => {
        const fetchdata = async () => {
            try {
                const response = await axios.get('https://maattilinks.in/portal/api/get-client');

                setCompany(response.data.records)
            }
            catch (error) {
                console.error('error fetching data:', error);
                Swal.fire({
                    icon: "error",
                    title: "try Again....",
                    text: 'Something Wrong',
                });
            }
        }
        fetchdata();
    }, [])

    const handleDisplays = async (id) => {
        setIsOpen(true)

        try {
            const response = await axios.post('https://maattilinks.in/portal/api/get-single-client', { userid: id });
            console.log(response);
            setCompanyData(response.data.records)
        } catch (error) {
            console.error(error);
        }
    }
    const pageCount = Math.ceil(company.length / userPerPage);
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
                    {companyData ? (
                        <div>

                            <p> <strong>Company:</strong> {companyData.company}</p>
                            <p> <strong>Address:</strong> {companyData.address}</p>
                            <p> <strong>City:</strong>{companyData.city}</p>
                            <p> <strong>State:</strong> {companyData.state}</p>
                            <p> <strong>Country:</strong> {companyData.country}</p>
                            <p> <strong>Owner:</strong> {companyData.name}</p>
                            <p> <strong>Number:</strong> {companyData.number}</p>
                            <p> <strong>Email:</strong> {companyData.email}</p>

                        </div>
                    ) : (
                        <p>Loading item details...</p>

                    )}

                </Modal>
            </div>

            <div id='tb'>

                <PSidebar />

                <div id='page-content-wrapper'>
                    <div className="container-fluid px-4">
                        <div className="row g-3 my-2 maindiv">
                            <div className="col-md-12">
                                <Table className="table table-striped  table-bordered userdata" id="formdata">
                                    <Thead>
                                        <Tr>
                                            <Th>S.No</Th>
                                            {/* <Th>id</Th> */}
                                            <Th>Company</Th>
                                            <Th>Address</Th>
                                            <Th>City</Th>
                                            <Th>State</Th>
                                            <Th>Country</Th>
                                            <Th>Name</Th>
                                            <Th>Number</Th>
                                            <Th>Email</Th>
                                        </Tr>
                                    </Thead>
                                    <Tbody>
                                        {company && company
                                            .slice(offset, offset + userPerPage)
                                            .map((companyData, index) => (
                                                <Tr key={companyData.id}>
                                                    <Td>{offset + index + 1}</Td>
                                                    {/* <Td>{companyData.id}</Td> */}
                                                    <Td>{companyData.company}</Td>
                                                    <Td>{companyData.address}</Td>
                                                    <Td>{companyData.city}</Td>
                                                    <Td>{companyData.state}</Td>
                                                    <Td>{companyData.country}</Td>
                                                    <Td>{companyData.name}</Td>
                                                    <Td>{companyData.number}</Td>
                                                    <Td>{companyData.email}</Td>
                                                    <Td><button id='i' type="button" className="btn btn-success bts" onClick={() => handleDisplays(companyData.id)}>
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
};
export default Company_profile;