import "./SOS.css";

import UserLayout from "../../../../layouts/UserLayout";

function SOS() {

    return (

        <UserLayout>

            <div className="sos">

                <h1>Emergency SOS</h1>

                <p>
                    Press the SOS button only during an emergency.
                    Your emergency contacts and nearby authorities
                    will be notified instantly.
                </p>

                <button className="sos-button">
                    SOS
                </button>

                <div className="sos-info">

                    <p>📍 Live Location : Enabled</p>

                    <p>👥 Emergency Contacts : 3</p>

                    <p>🚓 Nearby Police : Available</p>

                </div>

            </div>

        </UserLayout>

    );

}

export default SOS;