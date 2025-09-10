
import { Vehicle, VehicleType } from './types';

export const VEHICLES: Vehicle[] = [
  // Cars
  { id: 'maruti-suzuki-swift', name: 'Maruti Suzuki Swift', type: VehicleType.Car, mileage: 22 },
  { id: 'maruti-suzuki-baleno', name: 'Maruti Suzuki Baleno', type: VehicleType.Car, mileage: 23 },
  { id: 'maruti-suzuki-wagonr', name: 'Maruti Suzuki WagonR', type: VehicleType.Car, mileage: 25 },
  { id: 'maruti-suzuki-dzire', name: 'Maruti Suzuki Dzire', type: VehicleType.Car, mileage: 24 },
  { id: 'hyundai-i20', name: 'Hyundai i20', type: VehicleType.Car, mileage: 20 },
  { id: 'hyundai-creta', name: 'Hyundai Creta', type: VehicleType.Car, mileage: 17 },
  { id: 'hyundai-venue', name: 'Hyundai Venue', type: VehicleType.Car, mileage: 18 },
  { id: 'tata-nexon', name: 'Tata Nexon', type: VehicleType.Car, mileage: 17 },
  { id: 'tata-punch', name: 'Tata Punch', type: VehicleType.Car, mileage: 20 },
  { id: 'tata-altroz', name: 'Tata Altroz', type: VehicleType.Car, mileage: 23 },
  { id: 'mahindra-xuv700', name: 'Mahindra XUV700', type: VehicleType.Car, mileage: 15 },
  { id: 'mahindra-thar', name: 'Mahindra Thar', type: VehicleType.Car, mileage: 15 },
  { id: 'kia-seltos', name: 'Kia Seltos', type: VehicleType.Car, mileage: 17 },
  { id: 'honda-city', name: 'Honda City', type: VehicleType.Car, mileage: 18 },
  { id: 'toyota-innova-crysta', name: 'Toyota Innova Crysta', type: VehicleType.Car, mileage: 12 },
  
  // Bikes
  { id: 'hero-splendor-plus', name: 'Hero Splendor Plus', type: VehicleType.Bike, mileage: 80 },
  { id: 'hero-hf-deluxe', name: 'Hero HF Deluxe', type: VehicleType.Bike, mileage: 70 },
  { id: 'honda-activa-6g', name: 'Honda Activa 6G', type: VehicleType.Bike, mileage: 55 },
  { id: 'honda-shine', name: 'Honda Shine', type: VehicleType.Bike, mileage: 65 },
  { id: 'tvs-jupiter', name: 'TVS Jupiter', type: VehicleType.Bike, mileage: 62 },
  { id: 'tvs-apache-rtr-160', name: 'TVS Apache RTR 160', type: VehicleType.Bike, mileage: 45 },
  { id: 'bajaj-pulsar-150', name: 'Bajaj Pulsar 150', type: VehicleType.Bike, mileage: 50 },
  { id: 'bajaj-platina-100', name: 'Bajaj Platina 100', type: VehicleType.Bike, mileage: 75 },
  { id: 'royal-enfield-classic-350', name: 'Royal Enfield Classic 350', type: VehicleType.Bike, mileage: 35 },
  { id: 'royal-enfield-himalayan', name: 'Royal Enfield Himalayan', type: VehicleType.Bike, mileage: 30 },
  { id: 'yamaha-mt-15', name: 'Yamaha MT 15', type: VehicleType.Bike, mileage: 48 },
  { id: 'suzuki-access-125', name: 'Suzuki Access 125', type: VehicleType.Bike, mileage: 57 },
];

export const MOCK_FUEL_PRICES = {
  mumbai: { petrol: 104.21, diesel: 92.15 },
  delhi: { petrol: 94.72, diesel: 87.62 },
  bangalore: { petrol: 99.84, diesel: 85.93 },
};
