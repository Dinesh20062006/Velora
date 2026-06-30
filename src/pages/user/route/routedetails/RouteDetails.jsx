import "./RouteDetails.css";

import UserLayout from "../../../../layouts/UserLayout";

import Button from "../../../../common/Button/Button";

function RouteDetails() {

    return (

        <UserLayout>

            <div className="route-details">

                <h1>Recommended Safe Route</h1>

                <div className="route-card">

                    <h3>Distance</h3>

                    <p>4.8 km</p>

                </div>

                <div className="route-card">

                    <h3>Estimated Time</h3>

                    <p>12 Minutes</p>

                </div>

                <div className="route-card">

                    <h3>Safety Score</h3>

                    <p>95 / 100</p>

                </div>

                <Button text="Start Navigation" />

            </div>

        </UserLayout>

    );

}

export default RouteDetails;