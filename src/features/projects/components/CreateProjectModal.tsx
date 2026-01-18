import { useState } from 'react';
import { Modal } from '@/shared/components/ui/Modal';
import { Input } from '@/shared/components/ui/Input';
import { Button } from '@/shared/components/ui/Button';
import { Select } from '@/shared/components/ui/Select';
import { Textarea } from '@/shared/components/ui/Textarea';
import { DatePicker } from '@/shared/components/ui/DatePicker';
import { mockCompanies } from '@/services/mock/mockData';

interface CreateProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateProject: (project: any) => void;
}

export function CreateProjectModal({ isOpen, onClose, onCreateProject }: CreateProjectModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    companyId: '',
    companyName: '',
    startDate: '',
    endDate: '',
    type: '',
    budget: '',
    description: '',
    address: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Create project object
    const newProject = {
      name: formData.name,
      companyId: formData.companyId,
      companyName: formData.companyName,
      startDate: formData.startDate,
      endDate: formData.endDate || undefined,
      type: formData.type,
      budget: parseFloat(formData.budget.replace(/[^0-9.]/g, '')) || 0,
      description: formData.description,
      address: formData.address
    };

    onCreateProject(newProject);

    // Reset form
    setFormData({
      name: '',
      companyId: '',
      companyName: '',
      startDate: '',
      endDate: '',
      type: '',
      budget: '',
      description: '',
      address: ''
    });

    onClose();
  };

  const companyOptions = mockCompanies.map(c => ({
    value: c.id,
    label: c.name
  }));

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create New Project" maxWidth="2xl">
      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700">
              Project Name *
            </label>
            <Input
              placeholder="e.g. Skyline Tower Phase 2"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="h-11"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700">Company *</label>
            <Select
              options={companyOptions}
              value={formData.companyId}
              onChange={(e) => {
                const value = e.target.value;
                const selectedCompany = companyOptions.find(c => c.value === value);
                setFormData({
                  ...formData,
                  companyId: value,
                  companyName: selectedCompany?.label || ''
                });
              }}
              className="h-11"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700">
              Start Date *
            </label>
            <DatePicker
              date={formData.startDate ? new Date(formData.startDate) : undefined}
              setDate={(date) => setFormData({ ...formData, startDate: date ? date.toISOString() : '' })}
              placeholder="Select start date"
              className="h-11"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700">
              End Date
            </label>
            <DatePicker
              date={formData.endDate ? new Date(formData.endDate) : undefined}
              setDate={(date) => setFormData({ ...formData, endDate: date ? date.toISOString() : '' })}
              placeholder="Select end date"
              className="h-11"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700">Project Type *</label>
            <Select
              options={[
                { value: '', label: 'Select Type' },
                { value: 'apartment_building', label: 'Apartment Building' },
                { value: 'house', label: 'House' }
              ]}
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="h-11"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700">Budget *</label>
            <Input
              type="text"
              placeholder="$0.00"
              value={formData.budget}
              onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
              required
              className="h-11"
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-bold text-gray-700">
              Address *
            </label>
            <Input
              placeholder="Project location address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              required
              className="h-11"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-gray-700">
            Description
          </label>
          <Textarea
            placeholder="Enter project details..."
            rows={4}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" className="bg-[#1D4F6D] hover:bg-[#0f2331]">
            Create Project
          </Button>
        </div>
      </form>
    </Modal>
  );
}