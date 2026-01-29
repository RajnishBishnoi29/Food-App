import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import UserRegister from '../pages/UserRegister'
import UserLogin from '../pages/UserLogin'
import PartnerRegister from '../pages/PartnerRegister'
import PartnerLogin from '../pages/PartnerLogin'
import Home from '../pages/general/Home'
import CreateFoodPartner from '../pages/food-partner/CreateFoodPartner'
import Profile from '../pages/food-partner/Profile'
import Saved from '../pages/general/Saved'
import ProtectedRoute from '../pages/ProtectedRoute/ProtectedRoute'   // ✅ create this wrapper
import UserProfile from '../pages/general/UserProfile'

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        {/* Default route = Login */}
        <Route path="/" element={<UserLogin />} />

        {/* User & Partner Auth */}
        <Route path="/user/register" element={<UserRegister />} />
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/food-partner/register" element={<PartnerRegister />} />
        <Route path="/food-partner/login" element={<PartnerLogin />} />

        {/* Protected Routes */}
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route
          path="/create-food"
          element={
            <ProtectedRoute>
              <CreateFoodPartner />
            </ProtectedRoute>
          }
        />
        <Route
          path="/food-partner/:id"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/saved"
          element={
            <ProtectedRoute>
              <Saved />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/profile"
          element={
            <ProtectedRoute>
              <UserProfile />
            </ProtectedRoute>
          }
        />

        {/* fallback */}
        <Route path="*" element={<UserLogin />} />
      </Routes>
    </Router>
  )
}

export default AppRoutes
