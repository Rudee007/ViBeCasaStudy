import React from "react";
import "./AdminPanel.css";
import { lazy,useState,Suspense } from "react";
import Loader from './components/Loader';

const ProfileSetting = lazy(() => import('../src/components/ProfileSettings'))

type StatCardProps = {
  title: string;
  value: string | number;
};

const StatCard: React.FC<StatCardProps> = ({ title, value }) => (
  <div>
    <p>{title}</p>
    <h3>{value}</h3>
  </div>
);

export default function AdminPanel() {


  const [showProfile, setProfile] = useState(false)
    
  return (
    <div className="admin-container">
      <h2>Admin Dashboard</h2>


           <button
      onClick={()=> setProfile(true)}>
        
        ProfileSetting
      </button>

      {showProfile && (
        
        <Suspense fallback={<Loader/>}>
            <ProfileSetting/>
        </Suspense>
      )}


      <div className="stats-grid">
        <StatCard title="Total Users" value={120} />
        <StatCard title="Active Sessions" value={34} />
        <StatCard title="New Signups" value={8} />
        <StatCard title="Server Status" value="Online" />
      </div>

      <div className="info-section">
        <h4>Recent Activity</h4>
        <ul>
          <li>User John signed up</li>
          <li>Admin updated settings</li>
          <li>Server backup completed</li>
        </ul>
      </div>

    </div>
  );
}