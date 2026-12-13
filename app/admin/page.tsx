import type {Metadata} from 'next';
import {AdminDashboard} from '../../components/AdminDashboard';

export const metadata:Metadata={title:'Admin dashboard',robots:{index:false,follow:false}};
export const dynamic='force-dynamic';
export const revalidate=0;

export default function AdminPage(){return <main className="convoke-template admin-page"><div className="section"><AdminDashboard/></div></main>}
