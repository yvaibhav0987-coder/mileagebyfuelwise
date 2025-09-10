
export enum VehicleType {
  Car = 'Car',
  Bike = 'Bike',
}

export interface Vehicle {
  id: string;
  name: string;
  type: VehicleType;
  mileage: number; // in km/l
}
