
import React from 'react';
import { Link } from 'react-router-dom';
import { ArtisanType } from '../types';

const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="w-full max-w-4xl mx-auto text-center">
        <header className="mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 tracking-tight">
            NEHHDC Artisan Registry
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-600">
            Register artisans in Handloom and Handicrafts across Northeast India
          </p>
        </header>
        
        <main className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <RegistrationCard
            type={ArtisanType.Handloom}
            description="For artisans involved in weaving, spinning, and dyeing of fabrics using traditional looms."
          />
          <RegistrationCard
            type={ArtisanType.Handicraft}
            description="For artisans creating decorative or functional items by hand, including pottery, woodwork, and metalwork."
          />
        </main>
        
        <footer className="mt-16">
            <Link to="/admin" className="text-gray-500 hover:text-gray-700 hover:underline transition-colors duration-300">
                Admin Login
            </Link>
        </footer>
      </div>
    </div>
  );
};

interface RegistrationCardProps {
    type: ArtisanType;
    description: string;
}

const RegistrationCard: React.FC<RegistrationCardProps> = ({ type, description }) => {
    return (
        <div className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-center text-center transition-transform transform hover:-translate-y-2">
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">{type} Artisan</h2>
            <p className="text-gray-500 mb-6 flex-grow">{description}</p>
            <Link
              to={`/register/${type.toLowerCase()}`}
              className="w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-300"
            >
              {type} Artisan Registration
            </Link>
        </div>
    );
};

export default HomePage;
