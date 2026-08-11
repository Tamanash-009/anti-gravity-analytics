import { useState } from 'react';
import { ChevronLeft, ChevronRight, Inbox } from 'lucide-react';
import styles from './Table.module.css';

export interface Column<T> {
  header: string;
  accessor: keyof T | ((row: T) => React.ReactNode);
  sortable?: boolean;
}

interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  pageSize?: number;
  emptyMessage?: string;
}

export function Table<T extends Record<string, any>>({ data, columns, pageSize = 10, emptyMessage = "No data found." }: TableProps<T>) {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState<{ key: number; direction: 'asc' | 'desc' } | null>(null);

  const totalPages = Math.max(1, Math.ceil(data.length / pageSize));

  // Sorting logic
  const sortedData = [...data].sort((a, b) => {
    if (sortConfig !== null) {
      const column = columns[sortConfig.key];
      // Only sort by primitive values (if accessor is a key)
      if (typeof column.accessor === 'string' || typeof column.accessor === 'number') {
        const valA = a[column.accessor as keyof T];
        const valB = b[column.accessor as keyof T];
        
        if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
        if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
      }
    }
    return 0;
  });

  // Pagination logic
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedData = sortedData.slice(startIndex, startIndex + pageSize);

  const handleSort = (index: number, sortable?: boolean) => {
    if (!sortable) return;
    
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === index && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key: index, direction });
  };

  return (
    <div className={styles.container}>
      {data.length === 0 ? (
        <div className={styles.emptyState}>
          <Inbox size={48} strokeWidth={1} />
          <p>{emptyMessage}</p>
        </div>
      ) : (
        <>
          <table className={styles.table}>
            <thead>
              <tr>
                {columns.map((col, index) => (
                  <th 
                    key={index} 
                    onClick={() => handleSort(index, col.sortable)}
                    style={{ cursor: col.sortable ? 'pointer' : 'default' }}
                  >
                    {col.header}
                    {sortConfig?.key === index && (
                      <span style={{ marginLeft: '4px' }}>
                        {sortConfig.direction === 'asc' ? '↑' : '↓'}
                      </span>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {columns.map((col, colIndex) => (
                    <td key={colIndex}>
                      {typeof col.accessor === 'function' 
                        ? col.accessor(row) 
                        : (row[col.accessor] as React.ReactNode)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          
          <div className={styles.pagination}>
            <span>
              Showing {startIndex + 1} to {Math.min(startIndex + pageSize, data.length)} of {data.length} results
            </span>
            <div className={styles.paginationControls}>
              <button 
                className={styles.pageBtn} 
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft size={16} />
              </button>
              <span>Page {currentPage} of {totalPages}</span>
              <button 
                className={styles.pageBtn} 
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
