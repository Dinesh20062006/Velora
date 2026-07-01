import "./EmergencyContacts.css";

import UserLayout from "../../../../layouts/UserLayout";
import Button from "../../../../common/Button/Button";

import {
    FaUserCircle,
    FaPhoneAlt,
    FaPlus,
    FaTrash
} from "react-icons/fa";

function EmergencyContacts() {

    return (

        <UserLayout>

            <div className="contacts">

                <div className="contacts-header">

                    <h1>Emergency Contacts</h1>

                    <Button text="Add Contact"/>

                </div>

                <div className="contact-card">

                    <FaUserCircle className="contact-icon"/>

                    <div className="contact-info" style={{ color: "#ffffff" }}>

                        <h2>Mom</h2>

                        <p>+91 9876543210</p>

                        <span>Primary Contact</span>

                    </div>

                    <div className="contact-actions">

                        <FaPhoneAlt className="call-icon"/>

                        <FaTrash className="delete-icon"/>

                    </div>

                </div>

                <div className="contact-card">

                    <FaUserCircle className="contact-icon"/>

                    <div className="contact-info">

                        <h2>Brother</h2>

                        <p>+91 9876543211</p>

                        <span>Emergency Contact</span>

                    </div>

                    <div className="contact-actions">

                        <FaPhoneAlt className="call-icon"/>

                        <FaTrash className="delete-icon"/>

                    </div>

                </div>

                <div className="contact-card">

                    <FaUserCircle className="contact-icon"/>

                    <div className="contact-info">

                        <h2>Best Friend</h2>

                        <p>+91 9876543212</p>

                        <span>Emergency Contact</span>

                    </div>

                    <div className="contact-actions">

                        <FaPhoneAlt className="call-icon"/>

                        <FaTrash className="delete-icon"/>

                    </div>

                </div>

            </div>

        </UserLayout>

    );

}

export default EmergencyContacts;