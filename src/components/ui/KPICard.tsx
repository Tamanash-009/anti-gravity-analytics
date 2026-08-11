import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import styles from './KPICard.module.css';

interface KPICardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: number; // percentage change
  trendLabel?: string;
  invertTrendColor?: boolean; // If true, up is red, down is green (e.g. for Delays or Costs)
}

export function KPICard({ title, value, icon: Icon, trend, trendLabel, invertTrendColor = false }: KPICardProps) {
  
  let trendClass = styles.trendNeutral;
  let TrendIcon = Minus;
  
  if (trend !== undefined) {
    if (trend > 0) {
      trendClass = invertTrendColor ? styles.trendDown : styles.trendUp;
      TrendIcon = ArrowUpRight;
    } else if (trend < 0) {
      trendClass = invertTrendColor ? styles.trendUp : styles.trendDown;
      TrendIcon = ArrowDownRight;
    }
  }

  return (
    <div className={styles.kpiCard}>
      <div className={styles.header}>
        <span className={styles.title}>{title}</span>
        <Icon size={20} className={styles.icon} />
      </div>
      <div className={styles.value}>{value}</div>
      {trend !== undefined && (
        <div className={styles.footer}>
          <span className={trendClass}>
            <TrendIcon size={16} />
            {Math.abs(trend)}%
          </span>
          {trendLabel && <span className={styles.comparison}>{trendLabel}</span>}
        </div>
      )}
    </div>
  );
}
