import React,{createContext,useContext,useEffect,useMemo,useState} from 'react';
const C=createContext(null);
export function AppProvider({children}){
 const [saved,setSaved]=useState(()=>JSON.parse(localStorage.getItem('estate_saved')||'[]'));
 const [user,setUser]=useState(()=>JSON.parse(localStorage.getItem('estate_user')||'null'));
 useEffect(()=>localStorage.setItem('estate_saved',JSON.stringify(saved)),[saved]);
 useEffect(()=>user?localStorage.setItem('estate_user',JSON.stringify(user)):localStorage.removeItem('estate_user'),[user]);
 const value=useMemo(()=>({saved,user,setUser,toggleSaved:id=>setSaved(s=>s.includes(id)?s.filter(x=>x!==id):[...s,id]),logout:()=>setUser(null)}),[saved,user]);
 return <C.Provider value={value}>{children}</C.Provider>;
}
export const useApp=()=>useContext(C);