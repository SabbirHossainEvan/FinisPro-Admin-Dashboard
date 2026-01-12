import React, { useState } from 'react';
import { Folder, ChevronRight, ChevronDown } from 'lucide-react';
import { cn } from '../../lib/utils';
const folders = [{
  id: '1',
  name: 'Projects',
  children: [{
    id: '1-1',
    name: 'Skyline Tower'
  }, {
    id: '1-2',
    name: 'Harbor View'
  }, {
    id: '1-3',
    name: 'Metro Station'
  }]
}, {
  id: '2',
  name: 'Finance',
  children: [{
    id: '2-1',
    name: 'Invoices'
  }, {
    id: '2-2',
    name: 'Payroll'
  }, {
    id: '2-3',
    name: 'Tax Documents'
  }]
}, {
  id: '3',
  name: 'HR & Workforce',
  children: [{
    id: '3-1',
    name: 'Contracts'
  }, {
    id: '3-2',
    name: 'Certifications'
  }]
}, {
  id: '4',
  name: 'Safety',
  children: [{
    id: '4-1',
    name: 'Incident Reports'
  }, {
    id: '4-2',
    name: 'Inspections'
  }]
}];
export function FolderTree() {
  const [expanded, setExpanded] = useState<string[]>(['1']);
  const [selected, setSelected] = useState('1-1');
  const toggleExpand = (id: string) => {
    setExpanded(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };
  return <div className="w-64 border-r border-gray-100 bg-gray-50 p-4 h-[calc(100vh-12rem)] overflow-y-auto rounded-l-xl">
      <h3 className="text-sm font-semibold text-gray-500 mb-4 px-2">FOLDERS</h3>
      <div className="space-y-1">
        {folders.map(folder => <div key={folder.id}>
            <button onClick={() => toggleExpand(folder.id)} className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-200/50">
              {expanded.includes(folder.id) ? <ChevronDown className="h-4 w-4 text-gray-400" /> : <ChevronRight className="h-4 w-4 text-gray-400" />}
              <Folder className="h-4 w-4 text-blue-500" />
              {folder.name}
            </button>
            {expanded.includes(folder.id) && <div className="ml-6 space-y-1 mt-1">
                {folder.children.map(child => <button key={child.id} onClick={() => setSelected(child.id)} className={cn('flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-medium transition-colors', selected === child.id ? 'bg-white text-primary shadow-sm' : 'text-gray-600 hover:bg-gray-200/50')}>
                    <Folder className={cn('h-4 w-4', selected === child.id ? 'text-primary' : 'text-gray-400')} />
                    {child.name}
                  </button>)}
              </div>}
          </div>)}
      </div>
    </div>;
}