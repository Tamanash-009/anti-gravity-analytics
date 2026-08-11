import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Truck, Map, ShieldAlert, Bell, Search, Menu, X } from 'lucide-react';
import clsx from 'clsx';
import styles from './AppLayout.module.css';
import { useAppStore } from '../../store/useAppStore';

const navigation = [
  { name: 'Executive Overview', href: '/', icon: LayoutDashboard },
  { name: 'Operations & Routes', href: '/routes', icon: Map },
  { name: 'Fleet Analytics', href: '/fleet', icon: Truck },
  { name: 'Safety & Incidents', href: '/safety', icon: ShieldAlert },
];

export function AppLayout() {
  const { hubs, selectedHubId, setSelectedHubId } = useAppStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className={styles.layout}>
      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className={styles.mobileOverlay} onClick={() => setMobileMenuOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={clsx(styles.sidebar, mobileMenuOpen && styles.sidebarOpen)}>
        <div className={styles.sidebarHeader}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Truck size={24} className="text-primary-600" />
            <span>Anti-Gravity</span>
          </div>
          <button className={styles.mobileCloseBtn} onClick={() => setMobileMenuOpen(false)}>
            <X size={20} />
          </button>
        </div>
        
        <nav className={styles.nav}>
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) => 
                  clsx(styles.navItem, isActive && styles.navItemActive)
                }
              >
                <Icon size={20} />
                {item.name}
              </NavLink>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className={styles.main}>
        {/* Top Navigation */}
        <header className={styles.topNav}>
          <div className={styles.topNavLeft}>
            <button className={styles.mobileMenuBtn} onClick={() => setMobileMenuOpen(true)}>
              <Menu size={24} />
            </button>
            <div className={styles.globalFilter}>
              <span className={styles.filterLabel}>Global Filter:</span>
              <select 
                value={selectedHubId}
                onChange={(e) => setSelectedHubId(e.target.value)}
                className={styles.filterSelect}
              >
                <option value="ALL">All Hubs (System Wide)</option>
                {hubs.map(hub => (
                  <option key={hub.id} value={hub.id}>{hub.name}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className={styles.topNavRight}>
            <button className={styles.iconBtn} aria-label="Search">
              <Search size={20} />
            </button>
            <button className={styles.iconBtn} aria-label="Notifications">
              <Bell size={20} />
            </button>
            <div className={styles.userProfile}>
              <div className={styles.avatar}>AG</div>
              <div className={styles.userInfo}>
                <span className={styles.userName}>Admin User</span>
                <span className={styles.userRole}>Operations VP</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className={styles.content}>
          <Outlet />
        </div>
      </main>
    </div>
  );
}
