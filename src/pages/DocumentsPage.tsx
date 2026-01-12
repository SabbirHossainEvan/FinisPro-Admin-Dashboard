import React, { useState } from 'react';
import { FolderTree } from '../components/documents/FolderTree';
import { FileList } from '../components/documents/FileList';
import { UploadModal } from '../components/documents/UploadModal';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Search, Upload, Filter, Grid, List } from 'lucide-react';
export function DocumentsPage() {
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  return <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Document Center</h1>
          <p className="text-gray-500">
            Manage and organize project documentation
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button onClick={() => setIsUploadModalOpen(true)} className="gap-2">
            <Upload className="h-4 w-4" />
            Upload Files
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex h-[calc(100vh-12rem)] rounded-xl border border-gray-100 bg-white shadow-sm overflow-hidden">
        {/* Sidebar */}
        <FolderTree />

        {/* File Area */}
        <div className="flex-1 flex flex-col">
          {/* Toolbar */}
          <div className="flex items-center justify-between p-4 border-b border-gray-100">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input placeholder="Search files..." className="pl-10 h-9" />
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Filter className="h-4 w-4 text-gray-500" />
              </Button>
              <div className="h-6 w-px bg-gray-200 mx-1" />
              <Button variant="ghost" size="icon" className="h-9 w-9 bg-gray-100">
                <List className="h-4 w-4 text-gray-900" />
              </Button>
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Grid className="h-4 w-4 text-gray-500" />
              </Button>
            </div>
          </div>

          {/* Files */}
          <div className="flex-1 overflow-y-auto p-0">
            <FileList />
          </div>
        </div>
      </div>

      <UploadModal isOpen={isUploadModalOpen} onClose={() => setIsUploadModalOpen(false)} />
    </div>;
}