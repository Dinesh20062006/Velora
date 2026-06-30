import "./SOSCard.css";

function SOSCard() {
  return (
    <div className="sos-card">

      <h2>Emergency SOS</h2>

      <button className="sos-button">
        SOS
      </button>

      <p>
        Press and hold the SOS button to
        instantly alert your emergency
        contacts and nearby authorities.
      </p>

    </div>
  );
}

export default SOSCard;