import { properties } from '../data/properties';
const BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1';
async function request(path, options={}) {
 const response = await fetch(`${BASE}${path}`, {headers:{'Content-Type':'application/json',...(options.headers||{})},...options});
 const body = await response.json().catch(()=>({}));
 if (!response.ok) throw new Error(body.message || 'Request failed');
 return body.data ?? body;
}
export const api = {
 async getProperties(params={}) {
  try { const q=new URLSearchParams(Object.entries(params).filter(([,v])=>v)); const data=await request(`/properties${q.size?'?'+q:''}`); return Array.isArray(data)?data:(data.content||[]); }
  catch { return properties; }
 },
 async getProperty(id) { try{return await request(`/properties/${id}`)}catch{return properties.find(p=>String(p.id)===String(id))||properties[0]} },
 login: payload => request('/auth/login',{method:'POST',body:JSON.stringify(payload)}),
 register: payload => request('/auth/register',{method:'POST',body:JSON.stringify(payload)}),
 createProperty: (payload,token) => request('/properties',{method:'POST',headers:{Authorization:`Bearer ${token}`},body:JSON.stringify(payload)}),
 createBooking: (payload,token) => request('/bookings',{method:'POST',headers:{Authorization:`Bearer ${token}`},body:JSON.stringify(payload)})
};