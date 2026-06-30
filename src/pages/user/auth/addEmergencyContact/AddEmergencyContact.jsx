import "./AddEmergencyContact.css";
import { useNavigate } from "react-router-dom";

import Button from "../../../../common/Button/Button";
import Input from "../../../../common/Input/Input";

function AddEmergencyContact() {

  const navigate = useNavigate();

  return (

    <div className="contact">

      <div className="contact-container">

        <h1>Add Emergency Contact</h1>

        <p>
          Add a trusted person who will
          receive your emergency alerts.
        </p>

        <Input
          type="text"
          placeholder="Contact Name"
        />

        <Input
          type="text"
          placeholder="Relationship"
        />

        <Input
          type="text"
          placeholder="Mobile Number"
        />

        <Button
          text="Save Contact"
          onClick={() => navigate("/dashboard")}
        />

        <button
          className="add-btn"
        >
          + Add Another Contact
        </button>

      </div>

    </div>

  );

}

export default AddEmergencyContact;