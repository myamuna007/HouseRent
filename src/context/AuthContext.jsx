import { createContext, useContext, useEffect, useState } from 'react';
const AuthContext = createContext(null);
export function AuthProvider({children}) {
 const [user,setUser] = useState(()=>{try{return JSON.parse(localStorage.getItem('hr-user'))}catch{return null}});
 useEffect(()=>{if(user)localStorage.setItem('hr-user',JSON.stringify(user));else localStorage.removeItem('hr-user')},[user]);
 const login=(email,password)=>{const users=JSON.parse(localStorage.getItem('hr-users')||'[]');const found=users.find(u=>u.email.toLowerCase()===email.toLowerCase()&&u.password===password);if(!found)throw new Error('Email or password is incorrect. Try registering first.');const safe={name:found.name,email:found.email,role:found.role};setUser(safe);return safe};
 const register=(details)=>{const users=JSON.parse(localStorage.getItem('hr-users')||'[]');if(users.some(u=>u.email.toLowerCase()===details.email.toLowerCase()))throw new Error('An account with this email already exists.');users.push(details);localStorage.setItem('hr-users',JSON.stringify(users));const safe={name:details.name,email:details.email,role:details.role};setUser(safe);return safe};
 const logout=()=>setUser(null);
 return <AuthContext.Provider value={{user,login,register,logout}}>{children}</AuthContext.Provider>
}
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth=()=>useContext(AuthContext);