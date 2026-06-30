import "./SafeRoute.css";

import UserLayout from "../../../../layouts/UserLayout";

import Input from "../../../../common/Input/Input";
import Button from "../../../../common/Button/Button";

function SafeRoute() {

    return (

        <UserLayout>

            <div className="route">

                <h1>Find Safe Route</h1>

                <p>

                    Enter your starting location and destination
                    to find the safest route.

                </p>

                <Input
                    type="text"
                    placeholder="Current Location"
                />

                <Input
                    type="text"
                    placeholder="Destination"
                />

                <Button text="Find Route" />

            </div>

        </UserLayout>

    );

}

export default SafeRoute;