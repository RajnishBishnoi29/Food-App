import React from 'react'
import { Navigate } from 'react-router-dom'

function ProtectedRoute({children}) {
    const token = localStorage.getItem("token")

    if(!token){
        return <Navigate to="/user/login" replace />
    }
  return (
    <div>
      {children}
    </div>
  )
}

export default ProtectedRoute
