import axios from 'axios';
import React, { useEffect, useState } from 'react' ;
import { Link, useNavigate } from 'react-router-dom';

function A_Dashbord() {
    const [auth, setauth] = useState(false);
    const [message, setmessage] = useState('');
    const [name, setname] = useState('');
    axios.defaults.withCredentials = true;
    const navigate = useNavigate();

    useEffect(()=>{
        
        try {
            axios.get('http://localhost:8000/dashbord')
              .then(res => {
                if (res.data.Status ==="Success") {
                  setauth(true);
                  setname(res.data.name);
                  navigate('/admin')

              } else {
                setauth(false);
                setmessage(res.data.Error);
                navigate('/login')

                  
                }
              })
          }
          catch (err) { console.log(err) };
      
        
    });
    const handleDelete =() =>{

        axios.get('http://localhost:8000/logout')
        .then(res => {
            window.location.reload(true);
        }).catch(err => console.log(err));

    }

    return (
        <div className='container-mt-4'>
            {
             auth ?

                    <div>
                        <h3> you are authorised --- {name}</h3>
                        <button className='btn btn-danger' onClick={handleDelete}>Logout</button> 
                        <Link to="/applicant" className="btn btn-primary"> applicants </Link>
                    </div> :
                     <div>
                        <h3>{message}</h3>
                        <h3> Login Now</h3>
                        <Link to="/login" className="btn btn-primary"> login </Link>
                      
                    </div>

            }
        </div>
    )
}

export default A_Dashbord;