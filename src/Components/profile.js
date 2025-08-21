import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../store/autha";
import { useCookies } from "react-cookie";
function UserProfile() {
  const [cookies] = useCookies(["username"]);
  const [data, setData] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();
  const loggeinuser = cookies.username;

  // alert(loggeinuser.loggeinuser);
  // console.log("logog",loggeinuser);
  useEffect(() => {
    const fetchData = async () => {
      try {

        const response = await axios.get(
          `https://maattilinks.in/portal/api/user-profile/${loggeinuser}`
        );
        if (response.status === 200) {
          setData(response.data.user);
        } else {
          throw new Error("Network response was not ok");
        }
      } catch (error) {
        console.error("Data not retrieved", error);
      }
    };

    fetchData();

  }, [loggeinuser]);

  if (!user) {
    navigate("/login");
    return null;
  }
  return (
    <>
      <div className="container">
        <br />

        <form>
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
                value={data ? data.cinNo : ""}
                name="cinNo"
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
                // value="पंचायत रोजगार जागरूकता अभियान"
                value = {data ? data.campaign :''}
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
                name="company"
                // value="Maatti Links Global Private Limited"
                value={data ? data.company : ''}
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
                name="formNumber"
                value={data ? data.formNumber : ''}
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
                value={data ? data.applicationDate : ""}
                id="applicationDate"
                name="applicationDate"
                placeholder="Date of Application"
                required
              />
            </div>
            <div className="col-12 col-md-6 col-lg-6 form-group mb-3">
              <label for="state">राज्य जहां रोजगार करना चाहते हैं</label>
              <input
                className="form-control"
                wiremodel="state"
                id="state"
                value={data ? data.state : ""}
                name="state"
                 required
              />
            </div>

            <div className="col-12 col-md-6 col-lg-6 form-group mb-3">
              <label for="आवेदक का नाम (हिंदी में)">
                आवेदक का नाम (हिंदी में)
              </label>
              <input
                type="text"
                wiremodel="applicantName"
                id="applicantName"
                name="applicantName"
                value={data ? data.applicantName : ""}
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
                value={data ? data.fatherName : ""}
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
                value={data ? data.motherName : ""}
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
                name="fatherOccupation"
                value={data ? data.fatherOccupation : ""}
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
                value={data ? data.dob : ""}
                className="form-control"
                placeholder="Enter Relegion"
                required
              />
            </div>

            <div className="col-12 col-md-6 col-lg-6 form-group mb-3">
              <label> लिंग</label>
              <input
                className="form-control"
                wiremodel="gender"
                id="gender"
                name="gender"
                value={data ? data.gender : ""}
                required
              />

            </div>
            <div className="for-group col-12 col-md-6 col-lg-6 mb-3 ">
              {" "}
              <label for="relegion"> धर्म</label>
              <input
                type="text"
                wiremodel="relegion"
                id="relegion"
                name="relegion"
                value={data ? data.relegion : ""}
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
                name="nationality"
                value={data ? data.nationality : ""}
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
                name="castCategory"
                className="form-control"
                value={data ? data.castCategory : ""}
                required
              >
                <option value="श्रेणी सामान्य">श्रेणी सामान्य</option>

                <option value="पिछड़ा वर्ग">पिछड़ा वर्ग</option>
                <option value="अति पिछड़ा">अति पिछड़ा</option>

                <option value="अनुसूचित जाति">अनुसूचित जाति</option>

                <option value="अनुसूचित जनजाति">अनुसूचित जनजाति</option>
                <option value="विकलांग">विकलांग</option>
                <option value="अन्य">अन्य</option>
                required
              </select>
            </div>
            <div className="form-group col-12 col-md-6 col-lg-6 mb-3">
              <label for="forAadhaarNumber">आधार संख्या</label>
              <input
                type="text"
                wiremodel="aadhaar"
                id="aadhaar"
                name="aadhaar"
                value={data ? data.aadhaar : ""}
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
                name="permanentAddress"
                value={data ? data.permanentAddress : ""}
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
                name="mobileNo"
                value={data ? data.mobileNo : ""}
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
                name="relativeMobileNo"
                value={data ? data.relativeMobileNo : ""}
                className="form-control"
                placeholder="Enter Relatives Mobile Number"
                required
              />
            </div>
            <div className="col-12 col-md-6 col-lg-6 form-group mb-3">
              <label for="ई-मेल (यदि हो).">ई-मेल (यदि हो)</label>
              <input
                type="email"
                wiremodel="email"
                id="email"
                name="email"
                className="form-control"
                value={data ? data.email : ""}
                placeholder="Enter Email ID"

                required
              />
            </div>
            <div className="col-12 col-md-6 col-lg-6 form-group mb-3">
              <label for="forEducation"> शैक्षणिक योग्यता</label>
              <textarea
                wiremodel="education"
                id="education"
                name="education"
                value={data ? data.education : ""}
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
                name="workExperience"
                value={data ? data.workExperience : ""}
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
              name="password"
              value={data ? data.password : ""}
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

export default UserProfile;
