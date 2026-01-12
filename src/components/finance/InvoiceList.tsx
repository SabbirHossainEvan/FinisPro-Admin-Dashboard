import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { FileText, Download } from 'lucide-react';
import { formatCurrency } from '../../lib/utils';
const invoices = [{
  id: 'INV-2024-001',
  client: 'City Development Corp',
  amount: 125000,
  date: '2024-03-15',
  status: 'Paid'
}, {
  id: 'INV-2024-002',
  client: 'Harbor Properties LLC',
  amount: 85000,
  date: '2024-03-10',
  status: 'Overdue'
}, {
  id: 'INV-2024-003',
  client: 'Metro Transit Authority',
  amount: 250000,
  date: '2024-03-01',
  status: 'Sent'
}, {
  id: 'INV-2024-004',
  client: 'River Valley Inc',
  amount: 45000,
  date: '2024-02-28',
  status: 'Paid'
}];
export function InvoiceList() {
  return <Card className="h-full">
      <CardHeader>
        <CardTitle>Recent Invoices</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-gray-100">
          {invoices.map(invoice => <div key={invoice.id} className="flex items-center justify-between p-4 hover:bg-gray-50">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {invoice.client}
                  </p>
                  <p className="text-xs text-gray-500">{invoice.id}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-gray-900">
                  {formatCurrency(invoice.amount)}
                </p>
                <div className="flex items-center justify-end gap-2 mt-1">
                  <Badge variant={invoice.status === 'Paid' ? 'success' : invoice.status === 'Overdue' ? 'destructive' : 'secondary'} className="text-[10px] px-1.5 py-0">
                    {invoice.status}
                  </Badge>
                  <button className="text-gray-400 hover:text-gray-600">
                    <Download className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>)}
        </div>
      </CardContent>
    </Card>;
}