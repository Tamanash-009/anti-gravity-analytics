import { Card } from '../components/ui/Card';
import { Table } from '../components/ui/Table';
import type { Column } from '../components/ui/Table';
import type { Vehicle } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';

export function FleetPage() {
  const { getFilteredVehicles, hubs } = useAppStore();
  const vehicles = getFilteredVehicles();

  const getHubName = (id: string | null) => {
    if (!id) return 'In Transit';
    return hubs.find(h => h.id === id)?.name || id;
  };

  const columns: Column<Vehicle>[] = [
    { header: 'Vehicle ID', accessor: (row) => <span style={{ fontWeight: 500 }}>{row.id}</span>, sortable: true },
    { header: 'Type', accessor: 'type', sortable: true },
    { header: 'License Plate', accessor: 'licensePlate', sortable: false },
    { header: 'Status', accessor: (row) => (
      <span style={{ 
        padding: '2px 8px', 
        borderRadius: '9999px', 
        fontSize: '0.75rem', 
        fontWeight: 500,
        backgroundColor: row.status === 'Available' ? 'var(--color-success-bg)' : 
                         row.status === 'Maintenance' ? 'var(--color-danger-bg)' : 'var(--color-info-bg)',
        color: row.status === 'Available' ? 'var(--color-success-text)' : 
               row.status === 'Maintenance' ? 'var(--color-danger-text)' : 'var(--color-info-text)'
      }}>
        {row.status}
      </span>
    ), sortable: true },
    { header: 'Current Location', accessor: (row) => getHubName(row.currentHubId), sortable: false },
    { header: 'Last Maintenance', accessor: (row) => new Date(row.lastMaintenance).toLocaleDateString(), sortable: true },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <div>
        <h1 style={{ margin: 0, fontSize: '1.5rem' }}>Fleet Analytics</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginTop: 'var(--space-1)' }}>Vehicle utilization and maintenance status</p>
      </div>

      <Card title="Fleet Status" noPadding>
        <Table 
          data={vehicles} 
          columns={columns} 
          pageSize={10} 
          emptyMessage="No vehicles match the selected filters."
        />
      </Card>
    </div>
  );
}
