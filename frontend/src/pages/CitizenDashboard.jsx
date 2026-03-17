import React, { useContext, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import Navbar from '../components/common/Navbar';
import CreateForm from '../components/citizen/CreateForm';
import MyComplaints from '../components/citizen/MyComplaints';

const CitizenDashboard = () => {
  const { user } = useContext(AuthContext);
  const [refreshFlag, setRefreshFlag] = useState(0);

  // Triggered when a new complaint is successfully created
  const handleComplaintSuccess = () => {
      setRefreshFlag(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      
      <div className="bg-white border-b border-gray-100 py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
              <div>
                  <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Welcome back, {user?.name?.split(' ')[0]} 👋</h1>
                  <p className="mt-2 text-gray-500 text-lg">Report issues and track your community impact in real-time.</p>
              </div>
          </div>
      </div>

      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 h-full">
         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full items-start">
             
             {/* Left Column: Create Form */}
             <div className="col-span-1 lg:col-span-7 h-full">
                 <CreateForm onSuccess={handleComplaintSuccess} />
             </div>

             {/* Right Column: My Complaints List */}
             <div className="col-span-1 lg:col-span-5 h-[800px] sticky top-8">
                 <MyComplaints refreshFlag={refreshFlag} />
             </div>

         </div>
      </div>
    </div>
  );
};

export default CitizenDashboard;
