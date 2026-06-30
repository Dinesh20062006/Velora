import "./ReportSuccess.css";

import UserLayout from "../../../../layouts/UserLayout";

import Button from "../../../../common/Button/Button";

import { FaCheckCircle } from "react-icons/fa";

function ReportSuccess() {

    return (

        <UserLayout>

            <div className="report-success">

                <FaCheckCircle className="success-icon"/>

                <h1>Report Submitted Successfully</h1>

                <p>

                    Thank you for reporting the incident.

                    Your report has been securely submitted

                    to the authorities for further review.

                </p>

                <div className="report-id">

                    <h3>Report ID</h3>

                    <span>VR-2026-00125</span>

                </div>

                <Button text="Back to Dashboard"/>

            </div>

        </UserLayout>

    );

}

export default ReportSuccess;