import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Profile() {
  const navigate = useNavigate();
  const userId = sessionStorage.getItem('userId');
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (!userId) {
      navigate('/');
      return;
    }
    const userData = JSON.parse(localStorage.getItem(userId));
    setUser(userData);
  }, [userId, navigate]);

  if (!user) return <div className="loading">Loading...</div>;

  return (
    <div className="profile-container">
      <h2>Profile</h2>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Password:</strong> {user.password}</p>
      <Link to="/home" className="back-link">Back to Home</Link>
    </div>
  );
}

export default Profile;