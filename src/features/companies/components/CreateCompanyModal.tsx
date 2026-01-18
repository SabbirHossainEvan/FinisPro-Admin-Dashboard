import { useState } from 'react';
import { Modal } from '@/shared/components/ui/Modal';
import { Input } from '@/shared/components/ui/Input';
import { Button } from '@/shared/components/ui/Button';
import { Select } from '@/shared/components/ui/Select';
import { Company } from '@/shared/types';

interface CreateCompanyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateCompany: (company: Partial<Company>) => void;
}

export function CreateCompanyModal({
  isOpen,
  onClose,
  onCreateCompany
}: CreateCompanyModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    industry: '',
    description: '',
    website: '',
    phone: '',
    email: '',
    size: '',
    address: ''
  });

  const handleSubmit = () => {
    onCreateCompany({
      ...formData,
      contact: {
        name: 'Admin',
        email: formData.email,
        phone: formData.phone
      }
    } as any);
    // Reset form
    setFormData({
      name: '',
      industry: '',
      description: '',
      website: '',
      phone: '',
      email: '',
      size: '',
      address: ''
    } as any);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Company" className="max-w-2xl">
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Company Name
            </label>
            <Input
              placeholder="e.g. Acme Construction"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Industry
            </label>
            <Select
              placeholder="Select industry"
              options={[
                { label: 'Construction', value: 'construction' },
                { label: 'Architecture', value: 'architecture' },
                { label: 'Engineering', value: 'engineering' },
                { label: 'Supplier', value: 'supplier' }
              ]}
              value={formData.industry}
              onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">
            Description
          </label>
          <textarea
            className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="Brief description of the company..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Website</label>
            <Input
              placeholder="https://"
              value={(formData as any).website}
              onChange={(e) => setFormData({ ...formData, website: e.target.value } as any)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Phone</label>
            <Input
              placeholder="+1 (555) 000-0000"
              value={(formData as any).phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value } as any)}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Email</label>
            <Input
              type="email"
              placeholder="contact@company.com"
              value={(formData as any).email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value } as any)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Company Size
            </label>
            <Select
              placeholder="Select size"
              options={[
                { label: '1-10 Employees', value: 'small' },
                { label: '11-50 Employees', value: 'medium' },
                { label: '50+ Employees', value: 'large' }
              ]}
              value={(formData as any).size}
              onChange={(e) => setFormData({ ...formData, size: e.target.value } as any)}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Address</label>
          <Input
            placeholder="123 Business St, City, State, Zip"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          />
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Create Company</Button>
        </div>
      </div>
    </Modal>
  );
}