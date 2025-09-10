
import React from 'react';

const FuelPumpIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>
);
const DashboardIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
);
const RoadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" /></svg>
);
const FuelDropIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v3a3 3 0 01-3 3z" /></svg>
);

const GuideStep: React.FC<{ icon: React.ReactNode; title: string; description: string; }> = ({ icon, title, description }) => (
    <div className="flex items-start space-x-4 p-6 bg-brand-gray rounded-lg border border-brand-gray-light transform hover:scale-105 hover:border-brand-blue transition-all duration-300">
        <div className="flex-shrink-0 text-brand-blue">{icon}</div>
        <div>
            <h3 className="text-lg font-semibold text-white">{title}</h3>
            <p className="mt-1 text-gray-400">{description}</p>
        </div>
    </div>
);

export const Guide: React.FC = () => {
    return (
        <div className="animate-fade-in-up">
            <h2 className="text-3xl font-bold text-center">Calculate Your Mileage Manually</h2>
            <p className="text-gray-400 mt-2 text-center max-w-2xl mx-auto">Follow these simple steps for an accurate reading of your vehicle's real-world fuel efficiency.</p>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                <GuideStep 
                    icon={<FuelPumpIcon />}
                    title="1. Fill the Tank"
                    description="Go to a petrol station and get a full tank. Make sure the pump auto-cuts off at the same point for consistency."
                />
                <GuideStep 
                    icon={<DashboardIcon />}
                    title="2. Note Odometer Reading"
                    description="Before you drive off, note down the current reading on your odometer or reset your trip meter to zero."
                />
                <GuideStep 
                    icon={<RoadIcon />}
                    title="3. Drive Normally"
                    description="Use your vehicle as you normally would. Drive a significant distance (e.g., 100-200 km) for better accuracy."
                />
                <GuideStep 
                    icon={<FuelDropIcon />}
                    title="4. Refill and Note Litres"
                    description="Return to the same petrol station and refill the tank to the full mark again. Note down exactly how many litres of fuel were added."
                />
            </div>

            <div className="mt-12 p-8 bg-brand-gray-dark rounded-xl text-center border border-brand-gray-light">
                <h3 className="text-2xl font-bold">The Formula</h3>
                <p className="mt-4 text-gray-300 text-xl font-mono bg-brand-gray p-6 rounded-lg inline-block">
                    Mileage (km/l) = <span className="text-brand-blue">Distance Driven (km)</span> &divide; <span className="text-brand-blue">Fuel Used (litres)</span>
                </p>
                <p className="mt-4 text-gray-400 max-w-lg mx-auto">
                    Divide the distance you travelled (from your trip meter) by the amount of fuel you just added to get your accurate mileage.
                </p>
            </div>
        </div>
    );
};
