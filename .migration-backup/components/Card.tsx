import React from 'react';
import type { LucideIcon } from 'lucide-react';
import styles from './Card.module.css';

interface CardProps {
  icon?: LucideIcon;
  title: string;
  description: string;
  interactive?: boolean;
  gradient?: boolean;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  icon: Icon,
  title,
  description,
  interactive = true,
  gradient = false,
  className = '',
}) => {
  const classNames = [
    styles.card,
    interactive ? styles['card--interactive'] : '',
    gradient ? styles['card--gradient'] : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={classNames}>
      <div className={styles.cardInner}>
        {Icon && (
          <div className={styles.cardIcon} aria-hidden="true">
            <Icon size={20} />
          </div>
        )}
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.cardDescription}>{description}</p>
      </div>
    </div>
  );
};
