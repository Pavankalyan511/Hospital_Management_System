import React from 'react'
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
    let username = localStorage.getItem('username');
    if(!username){
        return <Navigate to="/login"/>;
    }
    return children;
}
export default ProtectedRoute