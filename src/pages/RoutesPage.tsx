import { useState } from 'react';
import { Filter } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { Card } from '../components/ui/Card';
import { Table } from '../components/ui/Table';
import type { Column } from '../components/ui/Table';
import type { Trip } from '../data/mockData';
import clsx from 'clsx';
import styles from './RoutesPage.module.css';

export function RoutesPage() {
  const { getFilteredTrips, hubs, vehicles } = useAppStore();
  const trips = getFilteredTrips();
  
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const filteredTrips = trips.filter(t => statusFilter === 'ALL' || t.status === statusFilter);

  const getHubName = (id: string) => hubs.find(h => h.id === id)?.name || id;
  const getVehiclePlate = (id: string) => vehicles.find(v => v.id === id)?.licensePlate || id;

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'Completed': return styles.badgeSuccess;
      case 'In Progress': return styles.badgeInfo;
      case 'Delayed': return styles.badgeDanger;
      case 'Cancelled': return styles.badgeWarning;
      default: return styles.badgeInfo;
    }
  };

  const columns: Column<Trip>[] = [
    { header: 'Trip ID', accessor: (row) => <span style={{ fontWeight: 500 }}>{row.id}</span>, sortable: true },
    { header: 'Vehicle', accessor: (row) => getVehiclePlate(row.vehicleId), sortable: false },
    { header: 'Origin', accessor: (row) => getHubName(row.originId), sortable: false },
    { header: 'Destination', accessor: (row) => getHubName(row.destinationId), sortable: false },
    { header: 'Departure Time', accessor: (row) => new Date(row.departureTime).toLocaleString(), sortable: true },
    { header: 'Est. Arrival', accessor: (row) => new Date(row.estimatedArrival).toLocaleString(), sortable: true },
    { header: 'Status', accessor: (row) => (
      <span className={clsx(styles.badge, getStatusBadge(row.status))}>
        {row.status}
      </span>
    ), sortable: true },
    { header: 'Cost', accessor: (row) => `$${row.cost}`, sortable: true },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Operations & Routes</h1>
          <p className={styles.subtitle}>Active transit and historical route performance</p>
        </div>
      </div>

      <Card title="Route Performance" action={
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Filter size={16} />
          <select 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{ padding: '4px 8px', borderRadius: '4px', border: '1px solid var(--border-medium)' }}
          >
            <option value="ALL">All Statuses</option>
            <option value="In Progress">In Progress</option>
            <option value="Delayed">Delayed</option>
            <option value="Completed">Completed</option>
            <option value="Scheduled">Scheduled</option>
          </select>
        </div>
      } noPadding>
        <Table 
          data={filteredTrips} 
          columns={columns} 
          pageSize={10} 
          emptyMessage="No routes found for the selected filters."
        />
      </Card>
    </div>
  );
}
