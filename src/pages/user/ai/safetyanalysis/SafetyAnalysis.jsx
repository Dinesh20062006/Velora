import "./SafetyAnalysis.css";

import UserLayout from "../../../../layouts/UserLayout";

function SafetyAnalysis(){

    return(

        <UserLayout>

            <div className="analysis">

                <h1>AI Safety Analysis</h1>

                <div className="analysis-card">

                    <h2>Safety Score</h2>

                    <span>92 / 100</span>

                </div>

                <div className="analysis-card">

                    <h2>Risk Level</h2>

                    <span>Low Risk</span>

                </div>

                <div className="analysis-card">

                    <h2>Recommendation</h2>

                    <p>

                        This area is safe for travel.
                        Stay on well-lit roads.

                    </p>

                </div>

            </div>

        </UserLayout>

    );

}

export default SafetyAnalysis;