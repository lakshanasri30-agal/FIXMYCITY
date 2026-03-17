import React, { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { createComplaint, uploadImage } from '../../services/complaintApi';
import { UploadCloud, MapPin, Loader2, Sparkles, CheckCircle } from 'lucide-react';

const CreateForm = ({ onSuccess }) => {
    const { t } = useTranslation();
    const fileInputRef = useRef(null);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: '',
    });
    const [imagePreview, setImagePreview] = useState(null);
    const [location, setLocation] = useState({ lat: null, lng: null, address: '' });
    
    // AI analysis states
    const [aiAnalyzing, setAiAnalyzing] = useState(false);
    const [aiData, setAiData] = useState(null);
    
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const categories = [
        'Potholes', 'Garbage', 'Streetlight', 'Water Leak', 'Fallen Tree', 'Other'
    ];

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImageChange = async (e) => {
        const file = e.target.files[0];
        if (file) {
            // Preview
            setImagePreview(URL.createObjectURL(file));
            
            // Simulate AI Analysis
            setAiAnalyzing(true);
            try {
                // In a real app we'd first post an image, get real url, then use it.
                // Here we simulate the AI analyzing
                const result = await uploadImage(file);
                setAiData(result);
                // Auto-fill category if blank
                if(!formData.category && categories.includes(result.category)){
                    setFormData(prev => ({...prev, category: result.category}));
                }
            } catch (err) {
                console.error("AI Analysis failed", err);
            } finally {
                setAiAnalyzing(false);
            }
        }
    };

    const handleGetLocation = () => {
        if (!navigator.geolocation) {
            setError('Geolocation is not supported by your browser');
            return;
        }
        navigator.geolocation.getCurrentPosition((position) => {
            setLocation({
                lat: position.coords.latitude,
                lng: position.coords.longitude,
                address: 'Auto-detected by GPS (' + position.coords.latitude.toFixed(4) + ', ' + position.coords.longitude.toFixed(4) + ')'
            });
        }, () => {
            setError('Unable to retrieve your location');
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        
        if(!location.lat || !location.lng) {
            setError('Please provide a location');
            return;
        }

        setLoading(true);
        try {
            // Submit to backend
            const payload = {
                title: formData.title,
                description: formData.description,
                category: formData.category,
                lat: location.lat,
                lng: location.lng,
                address: location.address,
                ai_tags: aiData?.tags || [],
                severity_index: aiData?.severity || 1,
                images: aiData?.url ? [aiData.url] : []
            };

            await createComplaint(payload);
            setFormData({ title: '', description: '', category: ''});
            setImagePreview(null);
            setAiData(null);
            setLocation({lat: null, lng: null, address: ''});
            if(onSuccess) onSuccess();

        } catch (err) {
            setError(err.response?.data?.error || 'Failed to submit complaint');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('dashboard.report_issue')}</h2>
            
            {error && (
                <div className="mb-6 bg-red-50 text-red-600 p-4 rounded-xl text-sm border border-red-100 flex items-center">
                    <AlertTriangle className="w-5 h-5 mr-2 shrink-0" />
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Image Upload Area with AI Detection */}
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">{t('form.upload_image')}</label>
                    
                    <div className="flex flex-col sm:flex-row gap-6">
                        <div 
                            onClick={() => fileInputRef.current?.click()}
                            className={`flex-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed rounded-xl cursor-pointer hover:bg-gray-50 transition-colors ${imagePreview ? 'border-brand-300 bg-brand-50' : 'border-gray-300'}`}
                        >
                            <div className="space-y-2 text-center">
                                {imagePreview ? (
                                    <img src={imagePreview} alt="Preview" className="mx-auto h-32 object-cover rounded-md shadow-sm" />
                                ) : (
                                    <UploadCloud className="mx-auto h-12 w-12 text-gray-400" />
                                )}
                                <div className="text-sm text-gray-600">
                                    <label className="relative cursor-pointer bg-transparent rounded-md font-medium text-brand-600 hover:text-brand-500 focus-within:outline-none focus:ring-0">
                                        <span>Click to attach image</span>
                                        <input ref={fileInputRef} id="file-upload" name="file-upload" type="file" className="sr-only" accept="image/*" onChange={handleImageChange} />
                                    </label>
                                </div>
                                {!imagePreview && <p className="text-xs text-gray-500">PNG, JPG up to 10MB</p>}
                            </div>
                        </div>
                        
                        {/* AI Analysis Result Panel */}
                        <div className="flex-1 rounded-xl bg-gray-50 border border-gray-100 overflow-hidden flex flex-col items-center justify-center p-6 text-center">
                             {aiAnalyzing ? (
                                 <div className="flex flex-col items-center justify-center text-brand-600 space-y-3">
                                     <Loader2 className="w-10 h-10 animate-spin" />
                                     <span className="font-semibold text-sm">AI analyzing image...</span>
                                 </div>
                             ) : aiData ? (
                                 <div className="flex flex-col items-center w-full space-y-3">
                                     <div className="bg-brand-100 text-brand-700 p-2 rounded-full mb-1">
                                         <Sparkles className="w-6 h-6" />
                                     </div>
                                     <h4 className="font-bold text-gray-900 border-b pb-2 w-full">AI Insights Loaded</h4>
                                     <div className="w-full space-y-2 text-sm text-left px-2">
                                          <div className="flex justify-between">
                                              <span className="text-gray-500">Suggested Category:</span>
                                              <span className="font-semibold text-gray-800">{aiData.category}</span>
                                          </div>
                                          <div className="flex justify-between items-center">
                                              <span className="text-gray-500">Severity Level:</span>
                                              <div className="flex gap-1">
                                                  {[1,2,3,4,5].map(s => (
                                                      <span key={s} className={`w-3 h-3 rounded-full ${s <= aiData.severity ? (aiData.severity > 3 ? 'bg-red-500' : 'bg-yellow-400') : 'bg-gray-200'}`}></span>
                                                  ))}
                                              </div>
                                          </div>
                                          <div className="pt-2 flex flex-wrap gap-1">
                                              {aiData.tags.map((tag, i) => (
                                                  <span key={i} className="px-2 py-0.5 bg-blue-50 text-blue-600 text-xs rounded border border-blue-100">{tag}</span>
                                              ))}
                                          </div>
                                     </div>
                                 </div>
                             ) : (
                                 <div className="text-center">
                                     <Sparkles className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                                     <p className="text-sm text-gray-500">Upload an image to auto-detect categories and severity via AI.</p>
                                 </div>
                             )}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="space-y-1 sm:col-span-2">
                        <label className="block text-sm font-medium text-gray-700">{t('form.title')}</label>
                        <input type="text" name="title" required value={formData.title} onChange={handleInputChange} className="block w-full py-2.5 px-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 sm:text-sm" placeholder="Brief summary of the issue" />
                    </div>

                    <div className="space-y-1 sm:col-span-2">
                        <label className="block text-sm font-medium text-gray-700">{t('form.description')}</label>
                        <textarea rows={4} name="description" required value={formData.description} onChange={handleInputChange} className="block w-full py-2.5 px-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 sm:text-sm resize-none" placeholder="Provide detailed information here..." />
                    </div>

                    <div className="space-y-1">
                        <label className="block text-sm font-medium text-gray-700">{t('form.category')}</label>
                        <select name="category" required value={formData.category} onChange={handleInputChange} className="block w-full py-2.5 px-3 border border-gray-200 rounded-lg bg-white focus:ring-2 focus:ring-brand-500 sm:text-sm">
                            <option value="" disabled>Select a category</option>
                            {categories.map((cat) => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>

                    <div className="space-y-1">
                        <label className="block text-sm font-medium text-gray-700">{t('form.location')}</label>
                        <div className="flex gap-2">
                            <input type="text" readOnly required value={location.address} className="block w-full py-2.5 px-3 border border-gray-200 rounded-lg bg-gray-50 text-gray-500 sm:text-sm cursor-not-allowed" placeholder="Pin location on map ->" />
                            <button type="button" onClick={handleGetLocation} className="shrink-0 flex items-center justify-center p-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-200 rounded-lg transition-colors tooltip" title="Auto-detect current location">
                                <MapPin className="w-5 h-5 text-gray-600" />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="pt-4 border-t border-gray-100 flex justify-end">
                    <button type="submit" disabled={loading} className={`flex items-center justify-center py-2.5 px-8 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 transition-colors ${loading ? 'opacity-75 cursor-not-allowed' : 'active:scale-95'}`}>
                        {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                        {loading ? 'Submitting...' : t('form.submit_complaint')}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreateForm;
