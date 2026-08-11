import { create } from 'zustand';
import type { Hub, Trip, Vehicle, Incident } from '../data/mockData';
import { mockHubs, mockTrips, mockVehicles, mockIncidents, mockKPIHistory } from '../data/mockData';

interface AppState {
  // Global Filters
  dateRange: { start: string; end: string } | null;
  selectedHubId: string | 'ALL';
  
  // Data
  hubs: Hub[];
  trips: Trip[];
  vehicles: Vehicle[];
  incidents: Incident[];
  kpiHistory: typeof mockKPIHistory;

  // Actions
  setDateRange: (start: string, end: string) => void;
  clearDateRange: () => void;
  setSelectedHubId: (hubId: string | 'ALL') => void;
  
  // Computed Data Getters (simple helpers)
  getFilteredTrips: () => Trip[];
  getFilteredIncidents: () => Incident[];
  getFilteredVehicles: () => Vehicle[];
}

export const useAppStore = create<AppState>((set, get) => ({
  dateRange: null,
  selectedHubId: 'ALL',
  
  hubs: mockHubs,
  trips: mockTrips,
  vehicles: mockVehicles,
  incidents: mockIncidents,
  kpiHistory: mockKPIHistory,

  setDateRange: (start, end) => set({ dateRange: { start, end } }),
  clearDateRange: () => set({ dateRange: null }),
  setSelectedHubId: (hubId) => set({ selectedHubId: hubId }),

  getFilteredTrips: () => {
    const { trips, selectedHubId, dateRange } = get();
    return trips.filter(trip => {
      let matches = true;
      if (selectedHubId !== 'ALL') {
        matches = matches && (trip.originId === selectedHubId || trip.destinationId === selectedHubId);
      }
      if (dateRange) {
        const tripDate = new Date(trip.departureTime).getTime();
        const start = new Date(dateRange.start).getTime();
        const end = new Date(dateRange.end).getTime();
        matches = matches && (tripDate >= start && tripDate <= end);
      }
      return matches;
    });
  },

  getFilteredIncidents: () => {
    const { incidents, selectedHubId, dateRange } = get();
    return incidents.filter(incident => {
      let matches = true;
      if (selectedHubId !== 'ALL') {
        matches = matches && incident.hubId === selectedHubId;
      }
      if (dateRange) {
        const incidentDate = new Date(incident.date).getTime();
        const start = new Date(dateRange.start).getTime();
        const end = new Date(dateRange.end).getTime();
        matches = matches && (incidentDate >= start && incidentDate <= end);
      }
      return matches;
    });
  },

  getFilteredVehicles: () => {
    const { vehicles, selectedHubId } = get();
    return vehicles.filter(v => {
      if (selectedHubId !== 'ALL') {
        return v.currentHubId === selectedHubId;
      }
      return true;
    });
  }
}));
