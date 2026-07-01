import "./SOS.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import UserLayout from "../../../../layouts/UserLayout";

function SOS() {

    const [started, setStarted] = useState(false);

    const [count, setCount] = useState(5);

    const navigate = useNavigate();

    useEffect(() => {

        if (!started) return;

        if (count === 0) {

            navigate("/emergency-alert");

            return;

        }

        const timer = setTimeout(() => {

            setCount((prev) => prev - 1);

        }, 1000);

        return () => clearTimeout(timer);

    }, [started, count, navigate]);

    return (

        <UserLayout>

            <div className="sos-page">

                <h1>Emergency SOS</h1>

                <p>

                    Press the button below.

                </p>

                {!started ? (

                    <button

                        className="sos-button"

                        onClick={() => setStarted(true)}

                    >

                        SOS

                    </button>

                ) : (

                    <>

                        <div className="countdown">

                            {count}

                        </div>

                        <p>

                            Sending emergency alert...

                        </p>

                        <button

                            className="cancel-btn"

                            onClick={() => {

                                setStarted(false);

                                setCount(5);

                            }}

                        >

                            Cancel

                        </button>

                    </>

                )}

            </div>

        </UserLayout>

    );

}

export default SOS;