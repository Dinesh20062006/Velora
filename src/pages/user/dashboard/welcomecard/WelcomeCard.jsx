import "./WelcomeCard.css";

function WelcomeCard() {
    return (
        <div className="welcome-card">
            <div className="welcome-text">
               <h2>Your Safety Matters ❤️</h2>
               <p>
                Velora is always by your side.
                Explore safe routes, monitor your surroundings,
                and stay connected with your trusted contacts.
                </p>
            </div>
             <div className="welcome-status">

        <div className="status-box">
          <h3>Today's Status</h3>
          <span className="safe">Safe</span>
        </div>

      </div>
        </div>
    )
}
export default WelcomeCard;