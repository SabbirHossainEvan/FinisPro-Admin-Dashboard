import React from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Upload, X } from 'lucide-react';
interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
}
export function UploadModal({
  isOpen,
  onClose
}: UploadModalProps) {
  return <Modal isOpen={isOpen} onClose={onClose} title="Upload Documents" className="max-w-md">
      <div className="space-y-6 py-4">
        <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer">
          <div className="mx-auto h-12 w-12 rounded-full bg-blue-50 flex items-center justify-center mb-4">
            <Upload className="h-6 w-6 text-blue-600" />
          </div>
          <h3 className="text-sm font-medium text-gray-900">
            Click to upload or drag and drop
          </h3>
          <p className="text-xs text-gray-500 mt-1">
            SVG, PNG, JPG or PDF (max. 10MB)
          </p>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-medium text-gray-900">Files</h4>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 bg-white rounded border border-gray-200 flex items-center justify-center">
                <span className="text-xs font-bold text-gray-500">PDF</span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">
                  Project_Specs.pdf
                </p>
                <p className="text-xs text-gray-500">2.4 MB</p>
              </div>
            </div>
            <button className="text-gray-400 hover:text-gray-600">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={onClose}>Upload Files</Button>
        </div>
      </div>
    </Modal>;
}