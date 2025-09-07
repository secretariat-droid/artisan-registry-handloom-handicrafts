
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Artisan } from '../types';
import { STATES_DISTRICTS, HANDLOOM_CRAFTS, HANDICRAFT_CRAFTS } from '../constants';
import Avatar from '../components/Avatar';

const AdminDashboardPage: React.FC = () => {
  const { artisans, logout } = useAppContext();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterState, setFilterState] = useState('');
  const [filterCraft, setFilterCraft] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/admin');
  };

  const filteredArtisans = useMemo(() => {
    return artisans
      .filter(artisan => {
        const matchesSearch =
          artisan.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          artisan.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          artisan.phone.includes(searchTerm);
        return matchesSearch;
      })
      .filter(artisan => (filterState ? artisan.state === filterState : true))
      .filter(artisan => (filterCraft ? artisan.skillCraftType === filterCraft : true));
  }, [artisans, searchTerm, filterState, filterCraft]);
  
  const allCrafts = useMemo(() => [...new Set([...HANDLOOM_CRAFTS, ...HANDICRAFT_CRAFTS])], []);
  
  const exportToCSV = () => {
    const headers = ['Name', 'State', 'District', 'Craft Type', 'Phone', 'Email', 'Certification'];
    const csvContent = [
      headers.join(','),
      ...filteredArtisans.map(a => [
        `"${a.fullName}"`,
        `"${a.state}"`,
        `"${a.district}"`,
        `"${a.skillCraftType}"`,
        `"${a.phone}"`,
        `"${a.email}"`,
        `"${a.trainingCertification || 'N/A'}"`
      ].join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.href) {
      URL.revokeObjectURL(link.href);
    }
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.setAttribute('download', 'nehhdc_artisans.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col sm:flex-row justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
          <button onClick={handleLogout} className="mt-2 sm:mt-0 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition-colors">
            Logout
          </button>
        </header>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <input
              type="text"
              placeholder="Search by name, email, phone..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
            />
            <select
              value={filterState}
              onChange={e => setFilterState(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All States</option>
              {Object.keys(STATES_DISTRICTS).map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <select
              value={filterCraft}
              onChange={e => setFilterCraft(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Crafts</option>
              {allCrafts.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <button
              onClick={exportToCSV}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
            >
              Export CSV
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-500">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3">Artisan</th>
                  <th scope="col" className="px-6 py-3">State</th>
                  <th scope="col" className="px-6 py-3">District</th>
                  <th scope="col" className="px-6 py-3">Craft Type</th>
                  <th scope="col" className="px-6 py-3">Contact</th>
                  <th scope="col" className="px-6 py-3">Certification</th>
                </tr>
              </thead>
              <tbody>
                {filteredArtisans.length > 0 ? filteredArtisans.map(artisan => (
                  <tr key={artisan.id} className="bg-white border-b hover:bg-gray-50">
                    <th scope="row" className="flex items-center px-6 py-4 text-gray-900 whitespace-nowrap">
                      <Avatar photo={artisan.photo} />
                      <div className="pl-3">
                        <div className="text-base font-semibold">{artisan.fullName}</div>
                        <div className="font-normal text-gray-500">{artisan.email}</div>
                      </div>
                    </th>
                    <td className="px-6 py-4">{artisan.state}</td>
                    <td className="px-6 py-4">{artisan.district}</td>
                    <td className="px-6 py-4">{artisan.skillCraftType}</td>
                    <td className="px-6 py-4">{artisan.phone}</td>
                    <td className="px-6 py-4">{artisan.trainingCertification || 'N/A'}</td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={6} className="text-center py-10 text-gray-500">
                      No artisans found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
