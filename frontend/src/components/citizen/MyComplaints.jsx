import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { getMyComplaints } from '../../services/complaintApi';
import { CheckCircle, Clock, AlertTriangle, FileBox, XCircle, ArrowUpCircle } from 'lucide-react';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

const MyComplaints = ({ refreshFlag }) => {
    const { t } = useTranslation();
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchComplaints = async () => {
            setLoading(true);
            try {
                // In full implementation, this API call returns ONLY the user's complaints
                const data = await getMyComplaints();
                setComplaints(data.data || []);
            } catch (error) {
                console.error('Failed to fetch complaints', error);
            } finally {
                setLoading(false);
            }
        };

        fetchComplaints();
    }, [refreshFlag]);

    const getStatusIcon = (status) => {
        switch (status) {
            case 'PENDING': return <Clock className="w-5 h-5 text-yellow-500" />;
            case 'ASSIGNED': return <AlertTriangle className="w-5 h-5 text-blue-500" />;
            case 'IN_PROGRESS': return <AlertTriangle className="w-5 h-5 text-orange-500" />;
            case 'RESOLVED': return <CheckCircle className="w-5 h-5 text-green-500" />;
            case 'REJECTED': return <XCircle className="w-5 h-5 text-red-500" />;
            default: return <Clock className="w-5 h-5 text-gray-400" />;
        }
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'PENDING': return <span className="bg-yellow-50 text-yellow-700 border border-yellow-200 px-2 py-1 rounded-full text-xs font-semibold">{t('status.pending')}</span>;
            case 'ASSIGNED': return <span className="bg-blue-50 text-blue-700 border border-blue-200 px-2 py-1 rounded-full text-xs font-semibold">{t('status.assigned')}</span>;
            case 'IN_PROGRESS': return <span className="bg-orange-50 text-orange-700 border border-orange-200 px-2 py-1 rounded-full text-xs font-semibold">{t('status.in_progress')}</span>;
            case 'RESOLVED': return <span className="bg-green-50 text-green-700 border border-green-200 px-2 py-1 rounded-full text-xs font-semibold">{t('status.resolved')}</span>;
            case 'REJECTED': return <span className="bg-red-50 text-red-700 border border-red-200 px-2 py-1 rounded-full text-xs font-semibold">{t('status.rejected')}</span>;
            default: return null;
        }
    };

    if (loading) {
        return (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col items-center justify-center min-h-[400px]">
                <svg className="animate-spin h-8 w-8 text-brand-500 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                <p className="text-gray-500 font-medium">Loading your reports...</p>
            </div>
        );
    }

    if (complaints.length === 0) {
        return (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col items-center justify-center min-h-[400px] text-center">
                <div className="bg-gray-50 p-4 rounded-full mb-4">
                     <FileBox className="h-10 w-10 text-gray-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">No complaints reported yet</h3>
                <p className="text-sm text-gray-500 max-w-sm">When you report civic issues like potholes or water leaks, they will appear here so you can track their status.</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 flex flex-col h-full">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center justify-between">
                <span>{t('dashboard.my_complaints')}</span>
                <span className="text-sm font-medium text-brand-600 bg-brand-50 px-3 py-1 rounded-full">
                    {complaints.length} Total
                </span>
            </h2>

            <div className="flex-1 overflow-y-auto pr-2 space-y-4" style={{ maxHeight: '600px' }}>
                {complaints.map((c) => (
                    <div key={c._id} className="group p-5 border border-gray-100 hover:border-brand-200 rounded-xl transition-all hover:shadow-md bg-white">
                        <div className="flex justify-between items-start mb-3">
                            <div className="flex items-center gap-2">
                                {getStatusBadge(c.status)}
                                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{c.category}</span>
                            </div>
                            <span className="text-xs text-gray-400 font-medium flex-shrink-0">
                                {dayjs(c.createdAt).fromNow()}
                            </span>
                        </div>
                        
                        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1 group-hover:text-brand-700 transition-colors">
                            {c.title}
                        </h3>
                        <p className="text-sm text-gray-500 line-clamp-2 mb-4">
                            {c.description}
                        </p>

                        {/* AI Tags display */}
                        {c.ai_tags && c.ai_tags.length > 0 && (
                            <div className="flex flex-wrap gap-1 mb-4 hidden sm:flex">
                                {c.ai_tags.map(tag => (
                                    <span key={tag} className="text-[10px] px-2 py-0.5 bg-gray-50 text-gray-500 rounded border border-gray-200">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}

                        <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                            <div className="flex items-center text-sm text-gray-500 gap-1.5 truncate max-w-[60%]">
                                <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                                <span className="truncate">{c.location?.address || 'Location unknown'}</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-brand-600 font-medium text-sm">
                                <ArrowUpCircle className="w-4 h-4" />
                                <span>{c.upvotes?.length || 0}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MyComplaints;
