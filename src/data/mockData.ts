export type HubStatus = 'Normal' | 'Congested' | 'Critical';
export type VehicleStatus = 'Available' | 'In Transit' | 'Maintenance' | 'Loading';
export type TripStatus = 'Scheduled' | 'In Progress' | 'Delayed' | 'Completed' | 'Cancelled';
export type IncidentSeverity = 'Low' | 'Medium' | 'High' | 'Critical';

export interface Hub {
  id: string;
  name: string;
  lat: number;
  lng: number;
  capacity: number; // total units
  currentLoad: number; // current units
  utilization: number; // percentage
  status: HubStatus;
}

export interface Vehicle {
  id: string;
  type: 'Semi-Truck' | 'Box Truck' | 'Van';
  licensePlate: string;
  status: VehicleStatus;
  currentHubId: string | null;
  fuelEfficiency: number; // mpg
  lastMaintenance: string; // ISO date
}

export interface Incident {
  id: string;
  date: string;
  description: string;
  severity: IncidentSeverity;
  vehicleId?: string;
  hubId?: string;
}

export interface Trip {
  id: string;
  vehicleId: string;
  originId: string;
  destinationId: string;
  status: TripStatus;
  departureTime: string;
  estimatedArrival: string;
  actualArrival?: string;
  cost: number;
}

// Generate deterministic random numbers for mock data
const seed = 12345;
let currentSeed = seed;
function random() {
  currentSeed = (currentSeed * 9301 + 49297) % 233280;
  return currentSeed / 233280;
}

function randomInt(min: number, max: number) {
  return Math.floor(random() * (max - min + 1)) + min;
}

function randomItem<T>(arr: T[]): T {
  return arr[randomInt(0, arr.length - 1)];
}

const hubNames = [
  'Atlanta Mega Hub', 'Chicago Distribution Center', 'Dallas Transit Point', 
  'Los Angeles Gateway', 'New York Metro Hub', 'Seattle Northwest Center',
  'Denver Central Hub', 'Miami South Hub'
];

export const mockHubs: Hub[] = hubNames.map((name, index) => {
  const capacity = randomInt(5000, 20000);
  const currentLoad = randomInt(2000, capacity);
  const utilization = (currentLoad / capacity) * 100;
  let status: HubStatus = 'Normal';
  if (utilization > 85) status = 'Congested';
  if (utilization > 95) status = 'Critical';

  return {
    id: `HUB-${100 + index}`,
    name,
    lat: 30 + random() * 15, // rough US bounding box
    lng: -120 + random() * 45,
    capacity,
    currentLoad,
    utilization,
    status
  };
});

export const mockVehicles: Vehicle[] = Array.from({ length: 150 }).map((_, i) => ({
  id: `VEH-${1000 + i}`,
  type: randomItem(['Semi-Truck', 'Semi-Truck', 'Box Truck', 'Van']),
  licensePlate: `TRK-${randomInt(100, 999)}`,
  status: randomItem(['Available', 'Available', 'In Transit', 'In Transit', 'Maintenance', 'Loading']),
  currentHubId: random() > 0.5 ? randomItem(mockHubs).id : null,
  fuelEfficiency: randomInt(6, 15),
  lastMaintenance: new Date(Date.now() - randomInt(0, 180) * 86400000).toISOString(),
}));

export const mockTrips: Trip[] = Array.from({ length: 300 }).map((_, i) => {
  const origin = randomItem(mockHubs);
  let destination = randomItem(mockHubs);
  while (destination.id === origin.id) {
    destination = randomItem(mockHubs);
  }
  
  const status = randomItem(['Scheduled', 'In Progress', 'In Progress', 'Delayed', 'Completed', 'Completed', 'Completed'] as TripStatus[]);
  const now = Date.now();
  const departureOffset = randomInt(-172800000, 86400000); // -2 days to +1 day
  const departureTime = now + departureOffset;
  const duration = randomInt(14400000, 86400000); // 4 hours to 24 hours
  const estimatedArrival = departureTime + duration;
  
  let actualArrival;
  if (status === 'Completed') {
    actualArrival = new Date(estimatedArrival + randomInt(-3600000, 7200000)).toISOString();
  }

  return {
    id: `TRP-${10000 + i}`,
    vehicleId: randomItem(mockVehicles).id,
    originId: origin.id,
    destinationId: destination.id,
    status,
    departureTime: new Date(departureTime).toISOString(),
    estimatedArrival: new Date(estimatedArrival).toISOString(),
    actualArrival,
    cost: randomInt(500, 3500)
  };
});

export const mockIncidents: Incident[] = Array.from({ length: 45 }).map((_, i) => ({
  id: `INC-${1000 + i}`,
  date: new Date(Date.now() - randomInt(0, 30) * 86400000).toISOString(),
  description: randomItem([
    'Tire blowout on I-80', 
    'Engine overheating', 
    'Loading dock collision', 
    'Severe weather delay', 
    'Missed maintenance window',
    'Driver hours-of-service violation'
  ]),
  severity: randomItem(['Low', 'Low', 'Medium', 'Medium', 'High', 'Critical'] as IncidentSeverity[]),
  vehicleId: random() > 0.3 ? randomItem(mockVehicles).id : undefined,
  hubId: random() > 0.7 ? randomItem(mockHubs).id : undefined,
}));

// Daily KPI history for the last 30 days
export const mockKPIHistory = Array.from({ length: 30 }).map((_, i) => {
  const date = new Date(Date.now() - (29 - i) * 86400000);
  return {
    date: date.toISOString().split('T')[0],
    utilization: 65 + Math.sin(i / 3) * 10 + random() * 5, // 55-80%
    onTimeDelivery: 85 + Math.cos(i / 4) * 8 + random() * 4, // 77-97%
    costPerMile: 2.10 + random() * 0.4 - 0.2, // ~2.10
    incidents: randomInt(0, 4)
  };
});
