
import axios from 'axios';
import '../userdata.css'
import Sidebar from "./SideBar"
import Topbar from "./TopBar";

import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const Deploy = () => {
  const [company, setCompany] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [UserData, setUserData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [Companyid, setCompanyid] = useState(0);
  const navigate = useNavigate();

  const { userID } = useParams();

  useEffect(() => {
    axios.get('https://maattilinks.in/portal/api/get-applications/3')
      .then((response) => {
        setCompany(response.data); 
        setIsLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
        setIsLoading(false);
      });

   axios.get(`http://localhost:8000/deploy/${userID}`)
      .then((res) => {
        setUserData(res.data);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching approved data:', error);
        setIsLoading(false);
      });
  }, [userID]);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  }

  const handalsave = (id) => {
    axios.post(`http://localhost:8000/confirm/${id}`, {Companyid})
        .then((res) => {
          if(res.data.status === "success"){
            alert('Application Confirmed Successfully');
            navigate('/deployeduser');
          } else{
            alert('deployement Failed')

          }
        })
        .catch((error) => {
            console.error('Error rejecting data:', error);
        });
       

  };

  // id get  from form ----------------------------------------------------------------------------------------------------------

  const cid = (e) => {
    e.stopPropagation()
    setCompanyid(e.target.value);
  }

  return (
    <div>
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <div className={`app ${isSidebarOpen ? 'open' : ''}`}>
          <Sidebar isOpen={isSidebarOpen} />
          <Topbar toggleSidebar={toggleSidebar} />

          <div className="container wrapper">
            <div className="container overflow-auto">

              {UserData && UserData.map((item, index) => (

                <div key={index} className="row">

                  <div className="col-md-6 col-sm-12 col-lg-6 mb-3">
                    <div className="form-group">
                      <input type="text" className="form-control" value={item.company} />
                    </div>
                  </div>

                  <div className="col-md-6 col-sm-12 col-lg-6 mb-3">
                    <div className="form-group">
                      <input type="text" className="form-control" value={item.cinNo} readOnly /></div>
                  </div>
                  <div className="col-md-6 col-sm-12 col-lg-6 mb-3">
                    <div className="form-group">
                      <input type="text" className="form-control" value={item.campaign} />
                    </div>
                  </div>

                  <div className="col-md-6 col-sm-12 col-lg-6 mb-3">
                    <div className="form-group">
                      <input type="text" className="form-control" value={item.formNumber} />
                    </div>
                  </div>
                  <div className="col-md-6 col-sm-12 col-lg-6 mb-3">
                    <div className="form-group">
                      <input type="text" className="form-control" value={item.applicationDate} />
                    </div>
                  </div>
                  <div className="col-md-6 col-sm-12 col-lg-6 mb-3">
                    <div className="form-group">
                      <input type="text" className="form-control" value={item.state} />
                    </div>
                  </div>
                  <div className="col-md-6 col-sm-12 col-lg-6 mb-3">
                    <div className="form-group">
                      <input type="text" className="form-control" value={item.applicantName} />
                    </div>
                  </div>
                  <div className="col-md-6 col-sm-12 col-lg-6 mb-3">
                    <div className="form-group">
                      <input type="text" className="form-control" value={item.fatherName} />
                    </div>
                  </div>
                  <div className="col-md-6 col-sm-12 col-lg-6 mb-3">
                    <div className="form-group">
                      <input type="text" className="form-control" value={item.motherName} />
                    </div>
                  </div>
                  <div className="col-md-6 col-sm-12 col-lg-6 mb-3">
                    <div className="form-group">
                      <input type="text" className='form-control' value={item.fatherOccupation} />
                    </div>
                  </div>
                  <div className="col-md-6 col-sm-12 col-lg-6 mb-3">
                    <div className="form-group">
                      <input type="text" className="form-control" value={item.occupation} />
                    </div>
                  </div>
                  <div className="col-md-6 col-sm-12 col-lg-6 mb-3">
                    <div className="form-group">
                      <input type="text" className="form-control" value={item.dob} />
                    </div>
                  </div>
                  <div className="col-md-6 col-sm-12 col-lg-6 mb-3">
                    <div className="form-group">
                      <input type="text" className="form-control" value={item.religion} />
                    </div>
                  </div>
                  <div className="col-md-6 col-sm-12 col-lg-6 mb-3">
                    <div className="form-group">
                      <input type="text" className="form-control" value={item.nationality} />
                    </div>
                  </div>
                  <div className="col-md-6 col-sm-12 col-lg-6 mb-3">
                    <div className="form-group">
                      <input type="text" className="form-control" value={item.castCategory} />
                    </div>
                  </div>
                  <div className="col-md-6 col-sm-12 col-lg-6 mb-3">
                    <div className="form-group">
                      <input type="text" className="form-control" value={item.aadhaar} />
                    </div>
                  </div>
                  <div className="col-md-6 col-sm-12 col-lg-6 mb-3">
                    <div className="form-group">
                      <input type="text" className="form-control" value={item.permanentAddress} />
                    </div>
                  </div>
                  <div className="col-md-6 col-sm-12 col-lg-6 mb-3">
                    <div className="form-group">
                      <input type="text" className="form-control" value={item.mobileNo} />
                    </div>
                  </div>
                  <div className="col-md-6 col-sm-12 col-lg-6 mb-3">
                    <div className="form-group">
                      <input type="text" className="form-control" value={item.relativeMobileNo} />
                    </div>
                  </div>
                  <div className="col-md-6 col-sm-12 col-lg-6 mb-3">
                    <div className="form-group">
                      <input type="text" className="form-control" value={item.email} />
                    </div>
                  </div>
                  <div className="col-md-6 col-sm-12 col-lg-6 mb-3">
                    <div className="form-group">
                      <input type="text" className="form-control" value={item.education} />
                    </div>
                  </div>

                  <div className="col-md-6 col-sm-12 col-lg-6 mb-3">
                    <div className="form-group">
                      <input type="text" className="form-control" value={item.motherName} />
                      <select className='form-control' onChange={cid}>
                        <label htmlFor='options'>select a Company</label>
                        {company.map((key, index) => (
                          <option key={index} value={key.id} id='options'>
                            {key.company}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <button type="button" className="btn btn-success bts" onClick={()=>handalsave(item.id)}>Confirm</button>
                </div>
              ))}
            </div>
          </div>
        </div>

      )}
    </div>
    
  );
}

export default Deploy;
