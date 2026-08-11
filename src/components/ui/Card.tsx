import React from 'react';
import clsx from 'clsx';
import styles from './Card.module.css';

interface CardProps {
  title?: string | React.ReactNode;
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
  action?: React.ReactNode;
}

export function Card({ title, children, className, noPadding = false, action }: CardProps) {
  return (
    <div className={clsx(styles.card, className)}>
      {title && (
        <div className={styles.header}>
          <h3 className={styles.title}>{title}</h3>
          {action && <div>{action}</div>}
        </div>
      )}
      <div className={clsx(styles.content, noPadding && styles.noPadding)}>
        {children}
      </div>
    </div>
  );
}
