import React from 'react';
import { Table } from '../ui/Table';
import { FileText, Image, FileSpreadsheet, MoreHorizontal, Download, Eye } from 'lucide-react';
import { Dropdown } from '../ui/Dropdown';
const files = [{
  id: '1',
  name: 'Project_Plan_v2.pdf',
  type: 'PDF',
  size: '2.4 MB',
  modified: '2024-03-15',
  owner: 'Sarah Connor'
}, {
  id: '2',
  name: 'Site_Photos_March.zip',
  type: 'ZIP',
  size: '15.8 MB',
  modified: '2024-03-14',
  owner: 'Mike Ross'
}, {
  id: '3',
  name: 'Budget_Q1_2024.xlsx',
  type: 'Excel',
  size: '1.2 MB',
  modified: '2024-03-12',
  owner: 'Jessica Pearson'
}, {
  id: '4',
  name: 'Contract_Agreement.pdf',
  type: 'PDF',
  size: '850 KB',
  modified: '2024-03-10',
  owner: 'Harvey Specter'
}, {
  id: '5',
  name: 'Safety_Inspection_Report.docx',
  type: 'Word',
  size: '1.5 MB',
  modified: '2024-03-08',
  owner: 'John Wick'
}];
export function FileList() {
  const getFileIcon = (type: string) => {
    switch (type) {
      case 'PDF':
        return <FileText className="h-5 w-5 text-red-500" />;
      case 'Excel':
        return <FileSpreadsheet className="h-5 w-5 text-green-500" />;
      case 'Image':
        return <Image className="h-5 w-5 text-blue-500" />;
      default:
        return <FileText className="h-5 w-5 text-gray-500" />;
    }
  };
  const columns = [{
    header: 'Name',
    accessorKey: 'name',
    cell: (row: any) => <div className="flex items-center gap-3">
          {getFileIcon(row.type)}
          <span className="font-medium text-gray-900">{row.name}</span>
        </div>
  }, {
    header: 'Size',
    accessorKey: 'size'
  }, {
    header: 'Modified',
    accessorKey: 'modified'
  }, {
    header: 'Owner',
    accessorKey: 'owner'
  }, {
    header: 'Actions',
    id: 'actions',
    cell: () => <Dropdown trigger={<button className="p-1 hover:bg-gray-100 rounded-full">
              <MoreHorizontal className="h-4 w-4 text-gray-500" />
            </button>} items={[{
      label: 'Preview',
      icon: <Eye className="h-4 w-4" />,
      onClick: () => {}
    }, {
      label: 'Download',
      icon: <Download className="h-4 w-4" />,
      onClick: () => {}
    }, {
      label: 'Rename',
      onClick: () => {}
    }, {
      label: 'Delete',
      onClick: () => {}
    }]} />
  }];
  return <Table data={files} columns={columns} />;
}