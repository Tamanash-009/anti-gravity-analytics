import { Card } from '../components/ui/Card';
import { Table } from '../components/ui/Table';
import type { Column } from '../components/ui/Table';
import type { Incident } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';

export function SafetyPage() {
  const { getFilteredIncidents, hubs, vehicles } = useAppStore();
  const incidents = getFilteredIncidents();

  const getHubName = (id?: string) => id ? hubs.find(h => h.id === id)?.name || id : 'N/A';
  const getVehiclePlate = (id?: string) => id ? vehicles.find(v => v.id === id)?.licensePlate || id : 'N/A';

  const columns: Column<Incident>[] = [
    { header: 'ID', accessor: (row) => <span style={{ fontWeight: 500 }}>{row.id}</span>, sortable: true },
    { header: 'Date', accessor: (row) => new Date(row.date).toLocaleString(), sortable: true },
    { header: 'Severity', accessor: (row) => (
      <span style={{ 
        padding: '2px 8px', 
        borderRadius: '9999px', 
        fontSize: '0.75rem', 
        fontWeight: 500,
        backgroundColor: row.severity === 'Critical' ? 'var(--color-danger-bg)' : 
                         row.severity === 'High' ? 'var(--color-warning-bg)' : 
                         row.severity === 'Medium' ? 'var(--color-info-bg)' : 'var(--color-secondary-100)',
        color: row.severity === 'Critical' ? 'var(--color-danger-text)' : 
               row.severity === 'High' ? 'var(--color-warning-text)' : 
               row.severity === 'Medium' ? 'var(--color-info-text)' : 'var(--color-secondary-900)'
      }}>
        {row.severity}
      </span>
    ), sortable: true },
    { header: 'Description', accessor: 'description', sortable: false },
    { header: 'Location/Hub', accessor: (row) => getHubName(row.hubId), sortable: false },
    { header: 'Vehicle involved', accessor: (row) => getVehiclePlate(row.vehicleId), sortable: false },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <div>
        <h1 style={{ margin: 0, fontSize: '1.5rem' }}>Safety & Incidents</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginTop: 'var(--space-1)' }}>Track and analyze safety reports and operational incidents</p>
      </div>

      <Card title="Incident Reports" noPadding>
        <Table 
          data={incidents.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime())} 
          columns={columns} 
          pageSize={10} 
          emptyMessage="No incidents found for the selected filters."
        />
      </Card>
    </div>
  );
}
