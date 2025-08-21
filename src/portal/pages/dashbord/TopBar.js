import React from 'react';
import axios from 'axios';
// import logo from '../../../assets/image/mattilinks.png';
import { useNavigate } from 'react-router-dom';

function Topbar() {
    const navigate = useNavigate();

    const handleDelete = () => {
        axios.get('http://localhost:8000/logout')
            .then(() => {
                
                navigate('/login');
            })
            .catch(err => console.log(err));
    };

    return (
        <div className='Topbar bg-gray-300 border-2 border-red-500 fixed w-full h-16 flex justify-between items-center transition-all duration-[400ms] pl-40 '>
            <div className='logo'>
                <picture>
                    {/* <img
                        className="w-16 h-16" // Add height to maintain aspect ratio
                        src={logo}
                        alt="logo"
                    /> */}
                </picture>
            </div>
            <button className='btn btn-danger' onClick={handleDelete}>Logout</button>
        </div>
    );
}

export default Topbar;
