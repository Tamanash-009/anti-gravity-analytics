import { AlertTriangle, Clock, DollarSign, Activity } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { Card } from '../components/ui/Card';
import { KPICard } from '../components/ui/KPICard';
import styles from './Dashboard.module.css';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

export function Dashboard() {
  const { 
    hubs, 
    getFilteredTrips, 
    getFilteredVehicles, 
    getFilteredIncidents,
    kpiHistory 
  } = useAppStore();

  const trips = getFilteredTrips();
  const vehicles = getFilteredVehicles();
  const incidents = getFilteredIncidents();

  // Calculate dynamic KPIs
  const totalVehicles = vehicles.length;
  const activeVehicles = vehicles.filter(v => v.status === 'In Transit').length;
  const fleetUtilization = totalVehicles > 0 ? Math.round((activeVehicles / totalVehicles) * 100) : 0;
  
  const delayedTrips = trips.filter(t => t.status === 'Delayed').length;
  const onTimePerformance = trips.length > 0 ? Math.round(((trips.length - delayedTrips) / trips.length) * 100) : 0;
  
  const totalCost = trips.reduce((sum, t) => sum + t.cost, 0);

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Executive Overview</h1>
          <p className={styles.subtitle}>System-wide intelligence and real-time operations</p>
        </div>
      </div>

      <div className={styles.kpiGrid}>
        <KPICard 
          title="Fleet Utilization" 
          value={`${fleetUtilization}%`} 
          icon={Activity} 
          trend={2.4} 
          trendLabel="vs last week"
        />
        <KPICard 
          title="On-Time Performance" 
          value={`${onTimePerformance}%`} 
          icon={Clock} 
          trend={-1.2} 
          trendLabel="vs last week"
        />
        <KPICard 
          title="Total Operating Cost" 
          value={`$${(totalCost / 1000).toFixed(1)}k`} 
          icon={DollarSign} 
          trend={5.1} 
          trendLabel="vs last week"
          invertTrendColor
        />
        <KPICard 
          title="Critical Incidents" 
          value={incidents.filter(i => i.severity === 'Critical' || i.severity === 'High').length} 
          icon={AlertTriangle} 
          trend={-12.5} 
          trendLabel="vs last week"
          invertTrendColor
        />
      </div>

      <div className={styles.chartGrid}>
        <Card title="30-Day Fleet Utilization Trend">
          <div className={styles.chartContainer}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={kpiHistory} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-primary-500)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--color-primary-500)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis 
                  dataKey="date" 
                  tickFormatter={(val) => new Date(val).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                  minTickGap={30}
                />
                <YAxis domain={['auto', 'auto']} tickFormatter={(val) => `${val}%`} />
                <Tooltip 
                  formatter={(value: any) => [`${Number(value).toFixed(1)}%`, 'Utilization']}
                  labelFormatter={(label) => new Date(label as string).toLocaleDateString()}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-md)' }}
                />
                <Area type="monotone" dataKey="utilization" stroke="var(--color-primary-600)" fillOpacity={1} fill="url(#colorUv)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Active Anomalies & Alerts">
          <div className={styles.anomaliesList}>
            {incidents.filter(i => i.severity === 'Critical' || i.severity === 'High').slice(0, 4).map(incident => (
              <div key={incident.id} className={styles.anomalyItem}>
                <AlertTriangle size={18} className={styles.anomalyIcon} style={{ color: 'var(--color-danger)' }} />
                <div className={styles.anomalyContent}>
                  <h4>{incident.description}</h4>
                  <p>{new Date(incident.date).toLocaleString()} • {incident.id}</p>
                </div>
              </div>
            ))}
            {incidents.filter(i => i.severity === 'Critical' || i.severity === 'High').length === 0 && (
              <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-tertiary)' }}>
                No active critical anomalies.
              </div>
            )}
          </div>
        </Card>
      </div>
      
      <div className={styles.chartGrid} style={{ gridTemplateColumns: '1fr 1fr' }}>
        <Card title="Hub Congestion Levels">
           <div className={styles.chartContainer}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hubs.sort((a,b) => b.utilization - a.utilization).slice(0, 5)} margin={{ top: 10, right: 30, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tickFormatter={(val) => val.split(' ')[0]} />
                <YAxis tickFormatter={(val) => `${val}%`} />
                <Tooltip cursor={{ fill: 'var(--bg-surface-hover)' }} />
                <Bar dataKey="utilization" fill="var(--color-warning)" radius={[4, 4, 0, 0]} name="Capacity Utilization" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card title="Delivery Cost per Mile Trend">
           <div className={styles.chartContainer}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={kpiHistory} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                 <defs>
                  <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-info)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--color-info)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis 
                  dataKey="date" 
                  tickFormatter={(val) => new Date(val).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                  minTickGap={30}
                />
                <YAxis domain={['auto', 'auto']} tickFormatter={(val) => `$${val.toFixed(2)}`} />
                <Tooltip 
                  formatter={(value: any) => [`$${Number(value).toFixed(2)}`, 'Cost/Mile']}
                  labelFormatter={(label) => new Date(label as string).toLocaleDateString()}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-md)' }}
                />
                <Area type="step" dataKey="costPerMile" stroke="var(--color-info)" fillOpacity={1} fill="url(#colorCost)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}
