
import React, { useState, useEffect, useMemo } from 'react';
import { VEHICLES, MOCK_FUEL_PRICES } from '../constants';
import type { Vehicle } from '../types';

const FavoriteStarIcon: React.FC<{ isFavorite: boolean; onClick: () => void; }> = ({ isFavorite, onClick }) => (
    <button onClick={onClick} className="p-2 rounded-full hover:bg-brand-gray-light transition-colors" aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500" viewBox="0 0 20 20" fill={isFavorite ? '#facc15' : 'none'} stroke="currentColor" strokeWidth="1.5">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
    </button>
);


export const CompareTool: React.FC = () => {
    const [vehicle1Id, setVehicle1Id] = useState(VEHICLES[0].id);
    const [vehicle2Id, setVehicle2Id] = useState(VEHICLES.find(v => v.type === 'Bike')?.id || VEHICLES[1].id);
    const [distance, setDistance] = useState('100');
    const [city, setCity] = useState('mumbai');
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

    useEffect(() => {
        localStorage.setItem('favoriteVehicles', JSON.stringify(favorites));
    }, [favorites]);

    const toggleFavorite = (vehicleId: string) => {
        setFavorites(prev => 
            prev.includes(vehicleId) 
                ? prev.filter(id => id !== vehicleId)
                : [...prev, vehicleId]
        );
    };
    
    const { favoriteVehicles, otherVehicles } = useMemo(() => {
        const favs = new Set(favorites);
        const favoriteVehicles = VEHICLES.filter(v => favs.has(v.id));
        const otherVehicles = VEHICLES.filter(v => !favs.has(v.id));
        return { favoriteVehicles, otherVehicles };
    }, [favorites]);

    const vehicle1 = VEHICLES.find(v => v.id === vehicle1Id)!;
    const vehicle2 = VEHICLES.find(v => v.id === vehicle2Id)!;
    const fuelPrice = MOCK_FUEL_PRICES[city as keyof typeof MOCK_FUEL_PRICES].petrol;
    const numericDistance = parseFloat(distance) || 100;

    const cost1 = (numericDistance / vehicle1.mileage) * fuelPrice;
    const cost2 = (numericDistance / vehicle2.mileage) * fuelPrice;

    const renderComparisonCard = (vehicle: Vehicle, cost: number) => (
        <div className="bg-brand-gray p-6 rounded-lg border border-brand-gray-light flex-1">
            <h4 className="text-xl font-bold text-white">{vehicle.name}</h4>
            <p className="text-sm text-gray-400">{vehicle.type}</p>
            <div className="mt-4 space-y-2">
                <p className="text-gray-300">Mileage: <span className="font-semibold text-white">{vehicle.mileage} km/l</span></p>
                <p className="text-gray-300">Running Cost for {numericDistance}km:</p>
                <p className="text-3xl font-bold text-brand-blue">₹{cost.toFixed(2)}</p>
            </div>
        </div>
    );
    
    const renderVehicleSelector = (id: string, setId: (id: string) => void, label: string) => (
        <div>
            <label className="block text-sm font-medium text-gray-300">{label}</label>
            <div className="flex items-center space-x-2 mt-1">
                <select value={id} onChange={(e) => setId(e.target.value)} className="block w-full bg-brand-gray rounded-md border-brand-gray-light shadow-sm focus:border-brand-blue focus:ring focus:ring-brand-blue focus:ring-opacity-50 text-white p-3 transition">
                    {favoriteVehicles.length > 0 && (
                        <optgroup label="Favorites">
                            {favoriteVehicles.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
                        </optgroup>
                    )}
                    <optgroup label={favoriteVehicles.length > 0 ? "All Vehicles" : "Vehicles"}>
                        {otherVehicles.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
                    </optgroup>
                </select>
                <FavoriteStarIcon isFavorite={favorites.includes(id)} onClick={() => toggleFavorite(id)} />
            </div>
        </div>
    );

    return (
        <div className="animate-fade-in-up">
            <h2 className="text-3xl font-bold text-center">Vehicle Comparison Tool</h2>
            <p className="text-gray-400 mt-2 text-center max-w-2xl mx-auto">Compare running costs between two vehicles based on mileage and live fuel prices.</p>

            <div className="mt-10 p-8 bg-brand-gray-dark rounded-xl shadow-2xl border border-brand-gray-light">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
                    {renderVehicleSelector(vehicle1Id, setVehicle1Id, "Compare Vehicle 1")}
                    {renderVehicleSelector(vehicle2Id, setVehicle2Id, "With Vehicle 2")}
                   
                    <div>
                        <label className="block text-sm font-medium text-gray-300">Distance (km)</label>
                         <input type="number" value={distance} onChange={(e) => setDistance(e.target.value)} className="mt-1 block w-full bg-brand-gray rounded-md border-brand-gray-light shadow-sm focus:border-brand-blue focus:ring focus:ring-brand-blue focus:ring-opacity-50 text-white p-3 transition" placeholder="e.g., 100" />
                    </div>
                    <div>
                         <label className="block text-sm font-medium text-gray-300">City (for fuel price)</label>
                         <select value={city} onChange={(e) => setCity(e.target.value)} className="mt-1 block w-full bg-brand-gray rounded-md border-brand-gray-light shadow-sm focus:border-brand-blue focus:ring focus:ring-brand-blue focus:ring-opacity-50 text-white p-3 transition">
                             {Object.keys(MOCK_FUEL_PRICES).map(c => <option key={c} value={c} className="capitalize">{c} (Petrol: ₹{MOCK_FUEL_PRICES[c as keyof typeof MOCK_FUEL_PRICES].petrol})</option>)}
                         </select>
                    </div>
                     <p className="text-xs text-gray-500 md:col-span-2">Fuel prices are for demonstration and may not be live. Use the star icon to save your favorite vehicles!</p>
                </div>

                <div className="mt-8 flex flex-col md:flex-row items-center justify-center gap-6">
                    {renderComparisonCard(vehicle1, cost1)}
                    <span className="text-gray-500 font-bold text-2xl my-4 md:my-0">VS</span>
                    {renderComparisonCard(vehicle2, cost2)}
                </div>
            </div>
        </div>
    );
};
