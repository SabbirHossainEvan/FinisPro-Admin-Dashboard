import type React from 'react';
import { Table } from '../ui/Table';
import { Badge } from '../ui/Badge';
import { formatCurrency } from '../../lib/utils';
import { MoreHorizontal } from 'lucide-react';
import { Dropdown } from '../ui/Dropdown';
const expenses = [{
  id: 'EXP-001',
  date: '2024-03-15',
  category: 'Materials',
  description: 'Concrete Supply - Batch 4',
  amount: 12500,
  status: 'Approved',
  project: 'Skyline Tower'
}, {
  id: 'EXP-002',
  date: '2024-03-14',
  category: 'Equipment',
  description: 'Crane Rental - Week 12',
  amount: 4500,
  status: 'Pending',
  project: 'Harbor View'
}, {
  id: 'EXP-003',
  date: '2024-03-14',
  category: 'Labor',
  description: 'Overtime Payment - Team A',
  amount: 2800,
  status: 'Approved',
  project: 'Skyline Tower'
}, {
  id: 'EXP-004',
  date: '2024-03-13',
  category: 'Subcontractor',
  description: 'Electrical Installation Phase 1',
  amount: 15000,
  status: 'Processing',
  project: 'Metro Station'
}, {
  id: 'EXP-005',
  date: '2024-03-12',
  category: 'Materials',
  description: 'Steel Beams Delivery',
  amount: 32000,
  status: 'Approved',
  project: 'River Bridge'
}];
export function ExpenseTable() {
  const columns = [{
    header: 'Date',
    accessorKey: 'date'
  }, {
    header: 'Description',
    accessorKey: 'description',
    cell: (row: any) => <div>
          <p className="font-medium text-gray-900">{row.description}</p>
          <p className="text-xs text-gray-500">{row.category}</p>
        </div>
  }, {
    header: 'Project',
    accessorKey: 'project'
  }, {
    header: 'Amount',
    accessorKey: 'amount',
    cell: (row: any) => <span className="font-medium text-gray-900">
          {formatCurrency(row.amount)}
        </span>
  }, {
    header: 'Status',
    accessorKey: 'status',
    cell: (row: any) => {
      const variants: Record<string, any> = {
        Approved: 'success',
        Pending: 'warning',
        Processing: 'info',
        Rejected: 'destructive'
      };
      return <Badge variant={variants[row.status] || 'default'}>
            {row.status}
          </Badge>;
    }
  }, {
    header: 'Actions',
    id: 'actions',
    cell: () => <Dropdown trigger={<button className="p-1 hover:bg-gray-100 rounded-full">
              <MoreHorizontal className="h-4 w-4 text-gray-500" />
            </button>} items={[{
      label: 'View Details',
      onClick: () => {}
    }, {
      label: 'Edit',
      onClick: () => {}
    }, {
      label: 'Delete',
      onClick: () => {}
    }]} />
  }];
  return <Table data={expenses} columns={columns} />;
}