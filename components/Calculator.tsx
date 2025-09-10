
import React, { useState, useMemo, useEffect } from 'react';
import { VEHICLES } from '../constants';
import type { Vehicle } from '../types';

const CarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M18 8a6 6 0 01-7.743 5.743L10 14l-1 1-1 1H6v2H2v-4l4.257-4.257A6 6 0 1118 8zm-6-4a4 4 0 100 8 4 4 0 000-8z" clipRule="evenodd" />
    <path d="M12 4a1 1 0 100-2 1 1 0 000 2zM4 12a1 1 0 100-2 1 1 0 000 2z" />
  </svg>
);
const BikeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
    <path d="M5.5 16a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM14.5 16a3.5 3.5 0 100-7 3.5 3.5 0 000 7z" />
    <path fillRule="evenodd" d="M6 8.5a1 1 0 011-1h1a.5.5 0 000-1H7a2 2 0 00-2 2v2.5a.5.5 0 001 0V9a.5.5 0 01.5-.5H8a.5.5 0 010 1H6.5a.5.5 0 01-.5-.5V8.5zM15 8h-3a1 1 0 00-1 1v2a1 1 0 001 1h3a1 1 0 001-1V9a1 1 0 00-1-1zm-1 2h-1V9h1v1z" clipRule="evenodd" />
  </svg>
);


export const Calculator: React.FC = () => {
    const [petrol, setPetrol] = useState<string>('10');
    const [selectedVehicleId, setSelectedVehicleId] = useState<string>(VEHICLES[0].id);
    const [manualMileage, setManualMileage] = useState<string>('');
    const [result, setResult] = useState<number | null>(null);
    const [favorites, setFavorites] = useState<string[]>([]);

    useEffect(() => {
        try {
            const storedFavorites = localStorage.getItem('favoriteVehicles');
            if (storedFavorites) {
                setFavorites(JSON.parse(storedFavorites));
            }
        } catch (error) {
            console.error("Failed to parse favorites from localStorage", error);
        }
    }, []);

    const { favoriteVehicles, otherVehicles } = useMemo(() => {
        const favs = new Set(favorites);
        const favoriteVehicles = VEHICLES.filter(v => favs.has(v.id));
        const otherVehicles = VEHICLES.filter(v => !favs.has(v.id));
        return { favoriteVehicles, otherVehicles };
    }, [favorites]);

    const isManual = selectedVehicleId === 'manual';
    const mileage = useMemo(() => {
        if (isManual) {
            return parseFloat(manualMileage) || 0;
        }
        const vehicle = VEHICLES.find(v => v.id === selectedVehicleId);
        return vehicle ? vehicle.mileage : 0;
    }, [selectedVehicleId, manualMileage, isManual]);

    const handleCalculate = () => {
        const petrolAmount = parseFloat(petrol);
        if (petrolAmount > 0 && mileage > 0) {
            setResult(petrolAmount * mileage);
        } else {
            setResult(null);
        }
    };
    
    return (
        <div className="flex flex-col items-center animate-fade-in-up">
            <div className="flex space-x-16 opacity-20">
                <CarIcon />
                <BikeIcon />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-center mt-4">Distance Your Fuel Can Take You</h1>
            <p className="text-gray-400 mt-4 text-center max-w-2xl">Enter your fuel amount and vehicle's mileage to instantly calculate your travel range.</p>
            
            <div className="mt-10 w-full max-w-xl bg-brand-gray-dark rounded-xl p-8 shadow-2xl border border-brand-gray-light">
                <div className="space-y-6">
                    <div>
                        <label htmlFor="petrol" className="block text-sm font-medium text-gray-300">Petrol Amount (in Litres)</label>
                        <input
                            type="number"
                            id="petrol"
                            value={petrol}
                            onChange={(e) => setPetrol(e.target.value)}
                            placeholder="e.g., 10"
                            className="mt-1 block w-full bg-brand-gray rounded-md border-brand-gray-light shadow-sm focus:border-brand-blue focus:ring focus:ring-brand-blue focus:ring-opacity-50 text-white p-3 transition"
                        />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="vehicle" className="block text-sm font-medium text-gray-300">Select Vehicle</label>
                            <select
                                id="vehicle"
                                value={selectedVehicleId}
                                onChange={(e) => {
                                  setSelectedVehicleId(e.target.value);
                                  if (e.target.value !== 'manual') setManualMileage('');
                                }}
                                className="mt-1 block w-full bg-brand-gray rounded-md border-brand-gray-light shadow-sm focus:border-brand-blue focus:ring focus:ring-brand-blue focus:ring-opacity-50 text-white p-3 transition"
                            >
                                {favoriteVehicles.length > 0 && (
                                    <optgroup label="Favorites">
                                        {favoriteVehicles.map(v => <option key={v.id} value={v.id}>{v.name} ({v.mileage} km/l)</option>)}
                                    </optgroup>
                                )}
                                <optgroup label={favoriteVehicles.length > 0 ? "All Vehicles" : "Vehicles"}>
                                    {otherVehicles.map(v => <option key={v.id} value={v.id}>{v.name} ({v.mileage} km/l)</option>)}
                                </optgroup>
                                <option value="manual">Enter Mileage Manually</option>
                            </select>
                        </div>
                         <div>
                            <label htmlFor="manual-mileage" className="block text-sm font-medium text-gray-300">Manual Mileage (km/l)</label>
                            <input
                                type="number"
                                id="manual-mileage"
                                value={manualMileage}
                                onChange={(e) => setManualMileage(e.target.value)}
                                placeholder="e.g., 22"
                                disabled={!isManual}
                                className={`mt-1 block w-full bg-brand-gray rounded-md border-brand-gray-light shadow-sm text-white p-3 transition ${!isManual ? 'opacity-50 cursor-not-allowed' : 'focus:border-brand-blue focus:ring focus:ring-brand-blue focus:ring-opacity-50'}`}
                            />
                        </div>
                    </div>
                </div>

                <button
                    onClick={handleCalculate}
                    className="mt-8 w-full bg-brand-blue text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-gray-dark focus:ring-brand-blue transition-transform transform hover:scale-105"
                >
                    Calculate Distance
                </button>

                {result !== null && (
                    <div className="mt-8 text-center bg-brand-gray p-6 rounded-lg animate-fade-in-up">
                        <p className="text-gray-400 text-lg">Estimated Distance:</p>
                        <p className="text-5xl font-extrabold text-white tracking-tight">{result.toFixed(2)} KM</p>
                    </div>
                )}
            </div>
        </div>
    );
};
