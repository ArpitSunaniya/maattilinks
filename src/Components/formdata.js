import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import axios from "axios";
import Swal from "sweetalert2";

function Registration() {
  const [formData, setFormdata] = useState({
    cinNo: "",
    campaign: "पंचायत रोजगार जागरूकता अभियान",
    company: "Maatti Links Global Private Limited",
    formNumber: "",
    applicationDate: "",
    state: "",
    applicantName: "",
    fatherName: "",
    motherName: "",
    fatherOccupation: "",
    dob: "",
    gender: "",
    relegion: "",
    nationality: "",
    castCategory: "",
    aadhaar: "",
    permanentAddress: "",
    mobileNo: "",
    relativeMobileNo: "",
    email: "",
    education: "",
    workExperience: "",
    password: "",
  });
  const handlechange = (e) => {
    e.preventDefault();
    const { name, value } = e.target;
    if (name === "cinNo" || name === "formNumber" || name === "mobileNo" || name === "relativeMobileNo" || name === "aadhaar") {
      if (!/^\d+$/.test(value)) {
        return;
      }
    }
    setFormdata({
      ...formData,
      [name]: value,
    });
  };
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "https://maattilinks.in/portal/api/application",
        formData
      );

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
        title: "Regstration is successfully",
      });

      navigate("/login");
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: error,
        text: error.data,
      });
      if (error.response) {
        console.error("Response Data:", error.response.data);
        console.error("Status Code:", error.response.status);
      }
    }
  };

  return (
    <>
      <Helmet>
        <title>Signup</title>
        <meta name="description" content="Get info for all your jobs" />
        <meta name="keywords" contents="Maattilinks , Jobs" />
      </Helmet>
      {/* <!--page header section start--> */}
      <section
        className=""
        style={{
          background:
            'url("assets/img/header-bg-5.jpg")no-repeat center center / cover',
        }}
      >
        <div className="section-lg bg-gradient-primary text-white section-header">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-md-8 col-lg-7">
                <div className="page-header-content text-center">
                  <h1> Registration </h1>
                  <nav
                    aria-label="breadcrumb"
                    className="d-flex justify-content-center"
                  >
                    <ol className="breadcrumb breadcrumb-transparent breadcrumb-text-light">
                      <li className="breadcrumb-item">
                        <Link to="/">Home</Link>
                      </li>

                      <li
                        className="breadcrumb-item active"
                        aria-current="page"
                      >
                        Registration
                      </li>
                    </ol>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form  */}
      <div className="container">
        <br></br>
        <form onSubmit={handleSubmit}>
          <h2 className="text-center mb-20">
            पंचायत रोजगार जागरूकता अभियान आवेदन
          </h2>
          <div className="row">
            <div className="col-12 col-md-6 col-lg-6 form-group mb-3">
              <label for="cin">CIN नंबर</label>
              <input
                type="text"
                className="form-control"
                wiremodel="cinNo"
                id="cinNo"
                value="10001458 "
                name="cinNo"
                onChange={handlechange}
                readOnly

              />
            </div>

            <div className="col-12 col-md-6 col-lg-6 form-group mb-3">
              <label for="campaign">अभियान</label>
              <input
                type="text"
                className="form-control"
                wiremodel="campaign"
                id="campaign"
                name="campaign"
                value={formData.campaign}
                onChange={handlechange}
                readonly
              />
            </div>

            <div className="col-12 col-md-6 col-lg-6 form-group mb-3">
              <label for="company">कंपनी</label>
              <input
                type="text"
                className="form-control"
                wiremodel="company"
                id="company"
                onChange={handlechange}
                name="company"
                value={formData.company}
                readonly
              />
            </div>
            <div className="col-12 col-md-6 col-lg-6 form-group mb-3">
              <label for="formNumber">फॉर्म निःशुल्क क्रम संख्या</label>
              <input
                type="text"
                className="form-control"
                wiremodel="formNumber"
                id="formNumber"
                onChange={handlechange}
                value={formData.formNumber}
                name="formNumber"
                placeholder="Enter Form Number"
                required
              />
            </div>

            <div className="col-12 col-md-6 col-lg-6 form-group mb-3">
              <label for="applicationDate">आवेदन पत्र दिनांक</label>
              <input
                type="date"
                className="form-control"
                wiremodel="applicationDate"
                onChange={handlechange}
                id="applicationDate"
                name="applicationDate"
                placeholder="Date of Application"
                required
              />
            </div>
            <div className="col-12 col-md-6 col-lg-6 form-group mb-3">
              <label for="state">राज्य जहां रोजगार करना चाहते हैं</label>
              <select
                className="form-control"
                wiremodel="state"
                id="state"
                name="state"
                onChange={handlechange}
                required
              >
                <option value="राज्य का चयन करें">राज्य का चयन करें</option> 
                <option value="आंध्रप्रदेश">आंध्रप्रदेश</option>
                <option value="महाराष्ट्र">महाराष्ट्र</option>
                <option value="दिल्ली">दिल्ली</option>
                <option value="तेलंगाना">तेलंगाना</option>
                <option value="केरल">केरल</option>
                <option value="तमिलनाडु">तमिलनाडु</option>
                <option value="पंजाब">पंजाब</option>
                <option value="राजस्थान">राजस्थान</option>
                <option value="मध्यप्रदेश">मध्यप्रदेश </option>
                <option value="जम्मू कश्मीर">जम्मू कश्मीर</option>
              </select>
            </div>

            <div className="col-12 col-md-6 col-lg-6 form-group mb-3">
              <label for="आवेदक का नाम (हिंदी में)">
                आवेदक का नाम (हिंदी में)
              </label>
              <input
                type="text"
                wiremodel="applicantName"
                id="applicantName"
                onChange={handlechange}
                name="applicantName"
                value={formData.applicantName}
                className="form-control"
                placeholder="Enter Name of Applicant"
                required
              />
            </div>
            <div className="col-12 col-md-6 col-lg-6 form-group mb-3">
              <label for="पिता का नाम.">पिता का नाम.</label>
              <input
                type="text"
                wiremodel="fatherName"
                id="fatherName"
                name="fatherName"
                value={formData.fatherName}
                onChange={handlechange}
                className="form-control"
                placeholder="Enter Father Name"
                required
              />
            </div>

            <div className="col-12 col-md-6 col-lg-6 form-group mb-3">
              <label for="माता का नाम.">माता का नाम. </label>
              <input
                type="text"
                wiremodel="motherName"
                id="motherName"
                name="motherName"
                value={formData.motherName}
                onChange={handlechange}
                className="form-control"
                placeholder="Enter Mother Name"
                required
              />
            </div>
            <div className="col-12 col-md-6 col-lg-6 form-group mb-3">
              <label for=" पेशा अभिभावक का"> पेशा अभिभावक का</label>
              <input
                type="text"
                wiremodel="fatherOccupation"
                id="fatherOccupation"
                onChange={handlechange}
                name="fatherOccupation"
                value={formData.fatherOccupation}
                className="form-control"
                placeholder="Father's Occupation"
                required
              />
            </div>
            <div className="col-12 col-md-6 col-lg-6 form-group mb-3">
              <label for="जन्मतिथि">जन्मतिथि</label>
              <input
                type="date"
                wiremodel="dob"
                id="dob"
                name="dob"
                onChange={handlechange}
                className="form-control"
                placeholder="Enter Relegion"
                required
              />
            </div>
            <div className="col-12 col-md-6 col-lg-6 form-group mb-3">
              <label> लिंग</label>
              <select
                className="form-control"
                wiremodel="gender"
                id="gender"
                onChange={handlechange}
                name="gender"
                required
              >
                <option type="gender">चयन करें</option>
                <option type="gender" value="female">
                  स्त्री
                </option>
                <option type="gender" value="male">
                  पुरुष
                </option>
              </select>
            </div>
            <div className="for-group col-12 col-md-6 col-lg-6 mb-3 ">
              <label for="relegion"> धर्म</label>
              <input
                type="text"
                wiremodel="relegion"
                id="relegion"
                onChange={handlechange}
                name="relegion"
                value={formData.relegion}
                className="form-control"
                placeholder="Enter Relegion"
                required
              />
            </div>

            <div className="col-12 col-md-6 col-lg-6 form-group mb-3">
              <label for="राष्ट्रीयता">राष्ट्रीयता</label>
              <input
                type="text"
                wiremodel="nationality"
                id="nationality"
                onChange={handlechange}
                name="nationality"
                value={formData.nationality}
                className="form-control"
                placeholder="Enter Nationality"
                required
              />
            </div>
            <div className="form-group col-12 col-md-6 col-lg-6 mb-3">
              <label for="forCastCategory" />
              वर्ग <label />
              <select
                wiremodel="castCategory"
                id="castCategory"
                onChange={handlechange}
                name="castCategory"
                className="form-control"
                required
              >
                <option value="श्रेणी का चयन करें">श्रेणी का चयन करें</option>
                <option value="श्रेणी सामान्य">श्रेणी सामान्य</option>
                <option value="पिछड़ा वर्ग">पिछड़ा वर्ग</option>
                <option value="अति पिछड़ा">अति पिछड़ा</option>
                <option value="अनुसूचित जाति">अनुसूचित जाति</option>
                <option value="अनुसूचित जनजाति">अनुसूचित जनजाति</option>
                <option value="विकलांग">विकलांग</option>
                <option value="अन्य">अन्य</option>
              </select>
            </div>
            <div className="form-group col-12 col-md-6 col-lg-6 mb-3">
              <label for="forAadhaarNumber">आधार संख्या</label>
              <input
                type="text"
                wiremodel="aadhaar"
                id="aadhaar"
                onChange={handlechange}
                name="aadhaar"
                value={formData.aadhaar}
                className="form-control"
                placeholder="Enter Aadhaar Number"
                required
              />
            </div>
            <div className="form-group col-12 col-md-6 col-lg-6 mb-3">
              <label for="स्थायी / पत्राचार का पता">
                स्थायी / पत्राचार का पता
              </label>
              <textarea
                wiremodel="permanentAddress"
                id="permanentAddress"
                onChange={handlechange}
                name="permanentAddress"
                className="form-control"
                rows="4"
                cols="50"
                placeholder="Enter Permanent Address"
                required
              ></textarea>
            </div>
            <div className="col-12 col-md-6 col-lg-6 form-group mb-3">
              <label for="mobile">मोबाइल नं०</label>
              <input
                type="tel"
                wiremodel="mobileNo"
                id="mobileNo"
                onChange={handlechange}
                value={formData.mobileNo}
                name="mobileNo"
                className="form-control"
                placeholder="Enter Mobile Number"
                required
              />
            </div>
            <div className="col-12 col-md-6 col-lg-6 form-group mb-3">
              <label for="परिवार सदस्य का मोबाइल नं०.">
                परिवार सदस्य का मोबाइल नं०.
              </label>
              <input
                type="tel"
                wiremodel="relativeMobileNo"
                id="relativeMobileNo"
                onChange={handlechange}
                value={formData.relativeMobileNo}
                name="relativeMobileNo"
                className="form-control"
                placeholder="Enter Relatives Mobile Number"
                required
              />
            </div>
            <div className="col-12 col-md-6 col-lg-6 form-group mb-3">
              <label for="ई-मेल .">ई-मेल </label>
              <input
                type="email"
                wiremodel="email"
                id="email"
                onChange={handlechange}
              
                name="email"
                className="form-control"
                placeholder="Enter Email ID"
                
              />
            </div>
            <div className="col-12 col-md-6 col-lg-6 form-group mb-3">
              <label for="forEducation"> शैक्षणिक योग्यता</label>
              <textarea
                wiremodel="education"
                id="education"
                onChange={handlechange}
                name="education"
                className="form-control"
                rows="4"
                cols="50"
                placeholder="Enter Education"
                required
              ></textarea>
            </div>
            <div className="col-12 col-md-6 col-lg-6 form-group mb-3">
              <label for="forWorkExperience">कार्य अनुभव</label>
              <textarea
                wiremodel="workExperience"
                id="workExperience"
                onChange={handlechange}
                name="workExperience"
                rows="4"
                cols="50"
                className="form-control"
                placeholder="Enter Work Experience"
                required
              ></textarea>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-6 form-group mb-3">
            <label for="password">पासवर्ड </label>
            <input
              type="password"
              wiremodel="password"
              id="password"
              onChange={handlechange}
              value={formData.password}
              name="password"
              className="form-control"
              placeholder="Enter Password"
              required
            />
          </div>
          <div className="text-start">
            <button type="submit" className="btn btn-primary mb-3">
              आवेदन जमा करें
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default Registration;