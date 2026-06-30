import React from 'react'
import "./Dashboard.css";

import UserLayout from "../../../../layouts/UserLayout";

import Header from "../header/Header";
import WelcomeCard from "../welcomecard/WelcomeCard";
import SafetyScore from "../safetyscore/SafetyScore";
import SOSCard from "../soscard/SOSCard";
import QuickActions from "../quickactions/QuickActions";
import NearbySafeZones from "../nearbysafezones/NearbySafeZones";
import EmergencyContacts from "../emergencycontacts/EmergencyContacts";
import RecentAlerts from "../recentalerts/RecentAlerts";

function Dashboard() {
  return (
     <UserLayout>
      <div className="dashboard">
        <Header />
        <WelcomeCard />
        <div className="dashboard-row">
          <SafetyScore />
          <SOSCard />
       </div>
        <QuickActions />
        <div className="dashboard-row">
          <NearbySafeZones />
          <EmergencyContacts />
        </div>
        <RecentAlerts />
      </div>
    </UserLayout>
  );
}
export default Dashboard