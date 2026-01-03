import React from 'react'
import { useState } from 'react';
import { createContext, useContext } from 'react';


export const AuthContext = createContext()

export const AuthProvider = ({children}) => {
    const initialAuthUser = localStorage.getItem("user" );
    const [authUser, setAuthUser] = useState(
        initialAuthUser ? JSON.parse(initialAuthUser) : undefined
    )
    return (
        <AuthContext.Provider value={[authUser, setAuthUser]}>
            {children}
        </AuthContext.Provider>
    )
}
export const useAuth = () => useContext(AuthContext);
