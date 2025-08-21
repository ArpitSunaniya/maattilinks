import React from 'react'
import { Link } from 'react-router-dom';
import { useFormik } from 'formik'
function Client() {
    const formik = useFormik({
        initialValues: {
            cname: '',
            cadd: '',
            country: '',
            state: '',
            city: '',
            cperson: '',
            cno: '',
            email: ''
        },
        validate: (values) => {
            const errors = {};
            if (!values.cname) {
                errors.cname = 'compnay name required';
            }
            if (!values.cadd) {
                errors.cadd = 'company address is required';
            }
            if (!values.country) {
                errors.country = 'country is required';
            }
            if (!values.state) {
                errors.state = 'state is required';
            }
            if (!values.city) {
                errors.city = 'city is required';
            }
            if (!values.cperson) {
                errors.cperson = ''
            }
        }
    })
    console.log(formik.values)

    return (
        <>
            <section
                className=""
                style={{
                    background:
                        'url("assets/img/header-bg-5.jpg")no-repeat center center / cover'
                }}
            >
                <div className="section-lg bg-gradient-primary text-white section-header">
                    <div className="container">
                        <div className="row justify-content-center">
                            <div className="col-md-8 col-lg-7">
                                <div className="page-header-content text-center">
                                    <h1> Clients </h1>
                                    <nav
                                        aria-label="breadcrumb"
                                        className="d-flex justify-content-center"
                                    >
                                        <ol className="breadcrumb breadcrumb-transparent breadcrumb-text-light">
                                            <li className="breadcrumb-item">
                                                <Link to="/">Home</Link>
                                            </li>

                                            <li className="breadcrumb-item active" aria-current="page">
                                                Clients
                                            </li>
                                        </ol>
                                    </nav>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <div className='containerclient'>
                <div className="container">
                    <br></br><br></br><br></br>
                    <form className="form" onChange={formik.handleSubmit}>
                        <h2>Add Clients</h2>
                        <div className="form-group">
                            <label htmlFor="Company-name">Company Name:</label>
                            <div className="relative">
                                <input
                                    className="form-control"
                                    id="name"
                                    name='cname'
                                    type="text"
                                    placeholder="Type your company name here..."
                                    required
                                    onChange={formik.handleChange}
                                    value={formik.values.cname}
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="text">Company Address:</label>
                            <div className="relative">
                                <input
                                    className="form-control"
                                    type="text"
                                    name='cadd'
                                    placeholder="Type your company address..."
                                    required
                                    onChange={formik.handleChange}
                                    value={formik.values.cadd}
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="text">Country:</label>
                            <div className="relative">
                                <input
                                    className="form-control"
                                    type="text"
                                    name='country'
                                    placeholder="Mention your country..."
                                    required
                                    onChange={formik.handleChange}
                                    value={formik.values.country}
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="text"> State:</label>
                            <div className="relative">
                                <input
                                    className="form-control"
                                    type="text"
                                    name='state'
                                    placeholder="Mention your state..."
                                    required
                                    onChange={formik.handleChange}
                                    value={formik.values.state}
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="text">City:</label>
                            <div className="relative">
                                <input
                                    className="form-control"
                                    type="text"
                                    id="designation"
                                    name='city'
                                    placeholder="Mention your city..."
                                    required
                                    onChange={formik.handleChange}
                                    value={formik.values.city}
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="name">Contact Person:</label>
                            <div className="relative">
                                <input
                                    className="form-control"
                                    type="text"
                                    name='cperson'
                                    id=""
                                    placeholder="Type your name..."
                                    required
                                    onChange={formik.handleChange}
                                    value={formik.values.cperson}
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="name">Contact No:</label>
                            <div className="relative">
                                <input
                                    className="form-control"
                                    type="text"
                                    name='cno'
                                    id=""
                                    placeholder="Type your contact no..."
                                    required
                                    onChange={formik.handleChange}
                                    value={formik.values.cno}
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="name">Email:</label>
                            <div className="relative">
                                <input
                                    className="form-control"
                                    type="email"
                                    name='email'
                                    id=""
                                    placeholder="Type your email..."
                                    required
                                    onChange={formik.handleChange}
                                    value={formik.values.email}
                                />
                            </div>
                        </div>
                        <div className="cbtn">
                            <Link to=''>
                                <button class="btn btn-primary" type="reset" style={{ marginRight: '10px' }}> Reset</button>
                            </Link>
                            <Link to="">
                                <button class="btn btn-primary" type="submit">Submit</button>
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </>

    )

}

export default Client;