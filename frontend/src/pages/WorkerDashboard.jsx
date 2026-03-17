import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import Navbar from '../components/common/Navbar';
import axios from 'axios';
import { Clock, AlertTriangle, CheckCircle, MapPin, UploadCloud, FileBox, ExternalLink } from 'lucide-react';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

const WorkerDashboard = () => {
    const { user } = useContext(AuthContext);
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedTask, setSelectedTask] = useState(null);
    const [updateMsg, setUpdateMsg] = useState('');
    const [statusUpdating, setStatusUpdating] = useState(false);

    const fetchTasks = async () => {
        setLoading(true);
        try {
            // Ideally backend filters assigned_to: req.user.id
            const res = await axios.get('/complaints');
            // Filter locally for simulation if backend sends all (mocking worker ID)
            const workerTasks = res.data.data.filter(c => c.status !== 'PENDING');
            setTasks(workerTasks);
        } catch (error) {
            console.error('Failed to fetch tasks', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleUpdateStatus = async (newStatus) => {
        if (!selectedTask) return;
        setStatusUpdating(true);
        try {
            await axios.put(`/complaints/${selectedTask._id}`, { status: newStatus });
            
            // If providing an update message, we'd normally post to /complaints/:id/updates
            if (updateMsg) {
                // Mocking update comment creation
                console.log(`Update posted: ${updateMsg}`);
            }

            setSelectedTask(null);
            setUpdateMsg('');
            fetchTasks(); // Refresh list
        } catch (err) {
            console.error(err);
        } finally {
            setStatusUpdating(false);
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'ASSIGNED': return <Clock className="w-5 h-5 text-blue-500" />;
            case 'IN_PROGRESS': return <AlertTriangle className="w-5 h-5 text-orange-500" />;
            case 'RESOLVED': return <CheckCircle className="w-5 h-5 text-green-500" />;
            default: return <Clock className="w-5 h-5 text-gray-400" />;
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />
            
            <div className="bg-white border-b border-gray-100 py-6 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Worker Portal</h1>
                        <p className="mt-1 text-gray-500 text-sm">Zone: Central • Dept: Maintenance</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="text-center px-4 border-r border-gray-200">
                            <span className="block text-2xl font-bold text-gray-900">{tasks.filter(t=>t.status==='RESOLVED').length}</span>
                            <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Resolved</span>
                        </div>
                        <div className="text-center px-2">
                            <span className="block text-2xl font-bold text-brand-600">{tasks.filter(t=>t.status==='ASSIGNED'||t.status==='IN_PROGRESS').length}</span>
                            <span className="text-xs text-brand-500 uppercase tracking-wider font-semibold">Active</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 h-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full items-start">
                    
                    {/* Left: Task List */}
                    <div className="col-span-1 lg:col-span-4 bg-white rounded-xl shadow-sm border border-gray-100 h-[700px] flex flex-col">
                        <div className="p-4 border-b border-gray-100 bg-gray-50/50 rounded-t-xl">
                            <h2 className="font-bold text-gray-900">Your Action Items</h2>
                        </div>
                        <div className="flex-1 overflow-y-auto p-2 space-y-2">
                            {loading ? (
                                <div className="p-8 text-center text-gray-500">Loading tasks...</div>
                            ) : tasks.length === 0 ? (
                                <div className="p-8 text-center text-gray-500 flex flex-col items-center">
                                    <FileBox className="w-8 h-8 mb-2 text-gray-300" />
                                    No tasks assigned yet.
                                </div>
                            ) : (
                                tasks.map((task) => (
                                    <button 
                                        key={task._id} 
                                        onClick={() => setSelectedTask(task)}
                                        className={`w-full text-left p-4 rounded-lg border transition-all ${selectedTask?._id === task._id ? 'border-brand-500 bg-brand-50 shadow-sm' : 'border-gray-100 hover:border-gray-300 hover:bg-gray-50'}`}
                                    >
                                        <div className="flex justify-between items-start mb-1.5">
                                            <span className="font-semibold text-gray-900 line-clamp-1">{task.title}</span>
                                            {getStatusIcon(task.status)}
                                        </div>
                                        <div className="flex justify-between items-center text-xs text-gray-500">
                                            <span className="uppercase font-medium tracking-wider">{task.category}</span>
                                            <span>{dayjs(task.createdAt).fromNow()}</span>
                                        </div>
                                    </button>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Right: Task Details & Actions */}
                    <div className="col-span-1 lg:col-span-8 bg-white rounded-xl shadow-sm border border-gray-100 h-[700px] flex flex-col overflow-hidden">
                        {selectedTask ? (
                            <>
                                <div className="p-6 border-b border-gray-100">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <div className="flex items-center gap-3 mb-2">
                                                <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${selectedTask.status === 'RESOLVED' ? 'bg-green-50 text-green-700 border-green-200' : selectedTask.status === 'IN_PROGRESS' ? 'bg-orange-50 text-orange-700 border-orange-200' : 'bg-blue-50 text-blue-700 border-blue-200'}`}>
                                                    {selectedTask.status.replace('_', ' ')}
                                                </span>
                                                <span className="text-sm text-gray-400 font-medium">Reported by Citizen</span>
                                            </div>
                                            <h2 className="text-2xl font-bold text-gray-900">{selectedTask.title}</h2>
                                        </div>
                                        
                                        {/* Status Actions */}
                                        {selectedTask.status !== 'RESOLVED' && (
                                            <div className="flex items-center gap-2 bg-gray-50 p-1.5 rounded-lg border border-gray-200">
                                                {selectedTask.status === 'ASSIGNED' && (
                                                    <button onClick={() => handleUpdateStatus('IN_PROGRESS')} disabled={statusUpdating} className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold rounded-md shadow-sm transition-colors disabled:opacity-50">
                                                        Start Work
                                                    </button>
                                                )}
                                                {selectedTask.status === 'IN_PROGRESS' && (
                                                    <button onClick={() => handleUpdateStatus('RESOLVED')} disabled={statusUpdating} className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold rounded-md shadow-sm transition-colors disabled:opacity-50">
                                                        Mark Resolved
                                                    </button>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/30">
                                    
                                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                                        <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2">Description</h3>
                                        <p className="text-gray-700">{selectedTask.description}</p>
                                    </div>

                                    <div className="grid grid-cols-2 gap-6">
                                        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                                            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Location</h3>
                                            <div className="flex items-start gap-3">
                                                <div className="bg-red-50 p-2 rounded-lg text-red-500">
                                                    <MapPin className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <p className="font-medium text-gray-900">Registered Address</p>
                                                    <p className="text-sm text-gray-500 leading-tight">{selectedTask.location?.address || 'GPS Coordinates Provided'}</p>
                                                    {selectedTask.location?.coordinates && (
                                                        <a href={`https://maps.google.com/?q=${selectedTask.location.coordinates[1]},${selectedTask.location.coordinates[0]}`} target="_blank" rel="noreferrer" className="text-brand-600 text-xs font-bold hover:underline mt-1 inline-flex items-center gap-1">
                                                            Open Map <ExternalLink className="w-3 h-3" />
                                                        </a>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                                            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Metrics</h3>
                                            <div className="space-y-3 font-medium">
                                                 <div className="flex justify-between items-center text-sm">
                                                     <span className="text-gray-500">Severity</span>
                                                     <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded text-xs font-bold">Level {selectedTask.severity_index || 3}</span>
                                                 </div>
                                                 <div className="flex justify-between items-center text-sm">
                                                     <span className="text-gray-500">Community Upvotes</span>
                                                     <span className="text-gray-900 font-bold">{selectedTask.upvotes?.length || 0}</span>
                                                 </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Issue Images */}
                                    {selectedTask.images?.length > 0 && (
                                        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                                            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Citizen Proof</h3>
                                            <img src={selectedTask.images[0]} alt="Issue" className="w-full h-48 object-cover rounded-lg border" />
                                        </div>
                                    )}

                                </div>

                                {/* Update Form (Bottom) */}
                                {selectedTask.status !== 'RESOLVED' && (
                                    <div className="p-4 border-t border-gray-200 bg-white">
                                        <div className="flex items-end gap-3">
                                            <div className="flex-1">
                                                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Post public update for citizen</label>
                                                <input 
                                                    type="text" 
                                                    value={updateMsg}
                                                    onChange={(e) => setUpdateMsg(e.target.value)}
                                                    placeholder="E.g., Team has arrived on site..." 
                                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none text-sm"
                                                />
                                            </div>
                                            <button className="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-sm rounded-lg flex items-center justify-center transition-colors tooltip" title="Attach completion photo">
                                                <UploadCloud className="w-5 h-5 mr-1.5" /> Photo
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="flex-1 flex flex-col items-center justify-center text-gray-400 p-8 text-center bg-gray-50/50">
                                <FileBox className="w-16 h-16 mb-4 text-gray-300" />
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Select a task to view details</h3>
                                <p className="max-w-sm">Choose an assigned issue from the left panel to update its status or post progress for the citizen.</p>
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
};

export default WorkerDashboard;
