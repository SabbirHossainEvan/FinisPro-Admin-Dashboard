import React from 'react';
import { cn } from '../../lib/utils';
import { ChevronDown, ChevronUp, ChevronsUpDown } from 'lucide-react';
export interface Column<T> {
  key: string;
  header: string;
  sortable?: boolean;
  render?: (item: T) => React.ReactNode;
  className?: string;
}
interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  onRowClick?: (item: T) => void;
  sortColumn?: string;
  sortDirection?: 'asc' | 'desc';
  onSort?: (column: string) => void;
  className?: string;
}
export function Table<T extends {
  id: string | number;
}>({
  data,
  columns,
  onRowClick,
  sortColumn,
  sortDirection,
  onSort,
  className
}: TableProps<T>) {
  return <div className={cn('w-full overflow-auto rounded-xl border border-gray-200 bg-white shadow-sm', className)}>
    <table className="w-full caption-bottom text-sm">
      <thead className="bg-gray-50/50 [&_tr]:border-b">
        <tr className="border-b border-gray-200 transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
          {columns.map(column => <th key={column.key} className={cn('h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0', column.sortable && 'cursor-pointer select-none hover:text-foreground', column.className)} onClick={() => column.sortable && onSort?.(column.key)}>
            <div className="flex items-center gap-2">
              {column.header}
              {column.sortable && <span className="text-gray-400">
                {sortColumn === column.key ? sortDirection === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" /> : <ChevronsUpDown className="h-4 w-4" />}
              </span>}
            </div>
          </th>)}
        </tr>
      </thead>
      <tbody className="[&_tr:last-child]:border-0">
        {data && data.length > 0 ? data.map(item => <tr key={item.id} className={cn('border-b border-gray-100 transition-colors hover:bg-gray-50/50 data-[state=selected]:bg-muted', onRowClick && 'cursor-pointer')} onClick={() => onRowClick?.(item)}>
          {columns.map(column => <td key={`${item.id}-${column.key}`} className="p-4 align-middle [&:has([role=checkbox])]:pr-0">
            {column.render ? column.render(item) : (item as any)[column.key]}
          </td>)}
        </tr>) : <tr>
          <td colSpan={columns.length} className="h-24 text-center text-muted-foreground">
            No results.
          </td>
        </tr>}
      </tbody>
    </table>
  </div>;
}