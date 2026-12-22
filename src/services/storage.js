import { initialHouses } from '../data/houses';
export const getHouses=()=>{try{return JSON.parse(localStorage.getItem('hr-houses'))||initialHouses}catch{return initialHouses}};
export const saveHouses=(houses)=>localStorage.setItem('hr-houses',JSON.stringify(houses));
export const getRequests=()=>JSON.parse(localStorage.getItem('hr-requests')||'[]');
export const saveRequests=(items)=>localStorage.setItem('hr-requests',JSON.stringify(items));