import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import Navbar from '../components/common/Navbar';
import axios from 'axios';
import { Users, AlertCircle, FileBox, CheckCircle, Clock, Search, Filter, ShieldCheck } from 'lucide-react';
import dayjs from 'dayjs';

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const [complaints, setComplaints] = useState([]);
    const [workers, setWorkers] = useState([]); // Simulated worker list
    const [loading, setLoading] = useState(true);
    
    // Filters
    const [statusFilter, setStatusFilter] = useState('ALL');
    const [categoryFilter, setCategoryFilter] = useState('ALL');
    const [searchQuery, setSearchQuery] = useState('');

    const fetchData = async () => {
        setLoading(true);
        try {
            const res = await axios.get('/complaints');
            setComplaints(res.data.data);

            // In a real app we'd fetch actual workers from /api/users?role=WORKER
            setWorkers([
                { _id: 'w1', name: 'Ramesh Singh', dept: 'Sanitation', tasks: 4 },
                { _id: 'w2', name: 'Sunita Patel', dept: 'Roads', tasks: 2 },
                { _id: 'w3', name: 'Arif Khan', dept: 'Water', tasks: 5 },
            ]);
        } catch (error) {
            console.error('Failed to fetch admin data', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleAssign = async (complaintId, workerId) => {
        try {
            // Re-assign status to ASSIGNED and assign worker
            await axios.put(`/complaints/${complaintId}`, { status: 'ASSIGNED', assigned_to: workerId });
            fetchData();
        } catch (err) {
            console.error(err);
        }
    };

    const handleReject = async (complaintId) => {
        try {
            await axios.put(`/complaints/${complaintId}`, { status: 'REJECTED' });
            fetchData();
        } catch (err) {
            console.error(err);
        }
    };

    // Stats
    const total = complaints.length;
    const pending = complaints.filter(c => c.status === 'PENDING').length;
    const active = complaints.filter(c => c.status === 'ASSIGNED' || c.status === 'IN_PROGRESS').length;
    const resolved = complaints.filter(c => c.status === 'RESOLVED').length;

    // Filter Logic
    const filteredComplaints = complaints.filter(c => {
        if (statusFilter !== 'ALL' && c.status !== statusFilter) return false;
        if (categoryFilter !== 'ALL' && c.category !== categoryFilter) return false;
        if (searchQuery && !c.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
        return true;
    });

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />
            
            {/* Header / Top Stats */}
            <div className="bg-brand-900 border-b border-brand-800 py-8 px-4 sm:px-6 lg:px-8 text-white relative overflow-hidden">
                <div className="absolute inset-0 z-0 bg-brand-500 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, rgba(20, 184, 166, 0.4) 0%, transparent 50%)' }}></div>
                <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <div className="flex items-center gap-2 text-brand-200 mb-1">
                            <ShieldCheck className="w-5 h-5" />
                            <span className="text-sm font-bold tracking-wider uppercase">Authority Console</span>
                        </div>
                        <h1 className="text-3xl font-bold tracking-tight">Platform Overview</h1>
                    </div>
                    
                    <div className="flex flex-wrap gap-4">
                        <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/10 flex-1 min-w-[120px]">
                            <p className="text-brand-200 text-xs font-bold uppercase tracking-wider mb-1">Total</p>
                            <p className="text-3xl font-extrabold">{total}</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/10 flex-1 min-w-[120px]">
                            <p className="text-yellow-300 text-xs font-bold uppercase tracking-wider mb-1">Pending</p>
                            <p className="text-3xl font-extrabold">{pending}</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/10 flex-1 min-w-[120px]">
                            <p className="text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">Active</p>
                            <p className="text-3xl font-extrabold">{active}</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/10 flex-1 min-w-[120px]">
                            <p className="text-green-300 text-xs font-bold uppercase tracking-wider mb-1">Resolved</p>
                            <p className="text-3xl font-extrabold">{resolved}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 h-full space-y-8">
                
                {/* Filters */}
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="flex-1 w-full relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input 
                            type="text" 
                            placeholder="Search complaints by title..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none"
                        />
                    </div>
                    <div className="flex gap-4 w-full md:w-auto">
                        <div className="relative flex-1 md:w-48">
                            <select 
                                value={statusFilter} 
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none appearance-none"
                            >
                                <option value="ALL">All Statuses</option>
                                <option value="PENDING">Pending</option>
                                <option value="ASSIGNED">Assigned</option>
                                <option value="IN_PROGRESS">In Progress</option>
                                <option value="RESOLVED">Resolved</option>
                                <option value="REJECTED">Rejected</option>
                            </select>
                            <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                </div>

                {/* Data Table */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Issue</th>
                                    <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Category & Severity</th>
                                    <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                                    <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Assignment</th>
                                    <th scope="col" className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {loading ? (
                                    <tr><td colSpan="5" className="px-6 py-12 text-center text-gray-500">Loading complaints...</td></tr>
                                ) : filteredComplaints.length === 0 ? (
                                    <tr><td colSpan="5" className="px-6 py-12 text-center text-gray-500 flex flex-col items-center"><FileBox className="w-10 h-10 mb-2 text-gray-300"/>No records found</td></tr>
                                ) : (
                                    filteredComplaints.map(c => (
                                        <tr key={c._id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4">
                                                <div className="text-sm font-semibold text-gray-900 border-l-2 border-brand-500 pl-3">{c.title}</div>
                                                <div className="text-xs text-gray-500 pl-3 mt-1">{dayjs(c.createdAt).format('DD MMM YYYY, HH:mm')}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="px-2.5 py-0.5 rounded border border-gray-200 bg-gray-50 text-xs font-medium text-gray-700 whitespace-nowrap mb-1 block w-max">
                                                    {c.category}
                                                </span>
                                                <div className="flex gap-0.5 ml-1 mt-1">
                                                    {[1,2,3,4,5].map(s => (
                                                        <div key={s} className={`w-2 h-2 rounded-sm ${s <= c.severity_index ? (c.severity_index > 3 ? 'bg-red-500' : 'bg-yellow-400') : 'bg-gray-200'}`}></div>
                                                    ))}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full border ${c.status === 'PENDING' ? 'bg-yellow-50 text-yellow-800 border-yellow-200' : c.status === 'RESOLVED' ? 'bg-green-50 text-green-800 border-green-200' : c.status==='REJECTED' ? 'bg-red-50 text-red-800 border-red-200' : 'bg-blue-50 text-blue-800 border-blue-200'}`}>
                                                    {c.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {c.status === 'PENDING' ? (
                                                    <select 
                                                        onChange={(e) => {
                                                            if(e.target.value) handleAssign(c._id, e.target.value);
                                                        }}
                                                        className="text-xs border border-gray-300 rounded px-2 py-1 outline-none focus:border-brand-500 max-w-[140px]"
                                                        defaultValue=""
                                                    >
                                                        <option value="" disabled>Assign Worker...</option>
                                                        {workers.filter(w => w.dept.toLowerCase().includes(c.category.split(' ')[0].toLowerCase()) || w.dept === 'Sanitation').map(w => (
                                                            <option key={w._id} value={w._id}>{w.name} ({w.tasks})</option>
                                                        ))}
                                                    </select>
                                                ) : c.status === 'REJECTED' ? (
                                                    <span className="text-xs italic text-gray-400">None</span>
                                                ) : (
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-6 h-6 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-bold text-[10px]">W</div>
                                                        <span className="font-medium text-gray-900 truncate max-w-[100px]">{workers.find(w=>w._id === c.assigned_to)?.name || 'Assigned'}</span>
                                                    </div>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                {c.status === 'PENDING' && (
                                                    <button onClick={() => handleReject(c._id)} className="text-red-600 hover:text-red-900 hover:bg-red-50 px-2 py-1 rounded transition-colors text-xs font-bold">Reject</button>
                                                )}
                                                <button className="text-brand-600 hover:text-brand-900 hover:bg-brand-50 px-2 py-1 rounded ml-2 transition-colors text-xs font-bold">View</button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
