import { useState } from 'react';
import { Modal } from '@/shared/components/ui/Modal';
import { Input } from '@/shared/components/ui/Input';
import { Button } from '@/shared/components/ui/Button';
import { Select } from '@/shared/components/ui/Select';
import { Camera, Building2, Globe, Mail, Phone, MapPin } from 'lucide-react';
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
    address: '',
    logo: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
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
      address: '',
      logo: ''
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Company" className="max-w-2xl">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Logo & Basic Info */}
        <div className="flex gap-6 items-start">
          <div className="space-y-2">
            <label className="text-sm font-black text-[#1D4F6D] uppercase tracking-widest">Company Logo</label>
            <div className="h-32 w-32 rounded-3xl border-2 border-dashed border-gray-200 bg-gray-50 flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-all group overflow-hidden relative">
              {formData.logo ? (
                <img src={formData.logo} alt="Logo Preview" className="h-full w-full object-cover" />
              ) : (
                <>
                  <Camera className="h-8 w-8 text-gray-400 group-hover:text-blue-500 mb-2" />
                  <span className="text-[10px] font-bold text-gray-400 group-hover:text-blue-500 uppercase">Upload</span>
                </>
              )}
            </div>
          </div>

          <div className="flex-1 space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-black text-[#1D4F6D] uppercase tracking-widest flex items-center gap-2">
                <Building2 className="h-4 w-4" /> Company Name
              </label>
              <Input
                placeholder="e.g. Acme Construction"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="h-12 rounded-xl text-sm font-medium"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-black text-[#1D4F6D] uppercase tracking-widest">Industry</label>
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
                className="h-12 rounded-xl text-sm font-medium"
              />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-black text-[#1D4F6D] uppercase tracking-widest">Description</label>
          <textarea
            className="flex min-h-[80px] w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-gray-400"
            placeholder="Brief description of the company..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-black text-[#1D4F6D] uppercase tracking-widest flex items-center gap-2">
              <Globe className="h-4 w-4" /> Website
            </label>
            <Input
              placeholder="https://"
              value={formData.website}
              onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              className="h-12 rounded-xl text-sm font-medium"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-black text-[#1D4F6D] uppercase tracking-widest">Company Size</label>
            <Select
              placeholder="Select size"
              options={[
                { label: '1-10 Employees', value: 'small' },
                { label: '11-50 Employees', value: 'medium' },
                { label: '50+ Employees', value: 'large' }
              ]}
              value={formData.size}
              onChange={(e) => setFormData({ ...formData, size: e.target.value })}
              className="h-12 rounded-xl text-sm font-medium"
            />
          </div>
        </div>

        {/* Contact Info */}
        <div className="grid grid-cols-2 gap-6 pt-4 border-t border-gray-100">
          <div className="space-y-2">
            <label className="text-sm font-black text-[#1D4F6D] uppercase tracking-widest flex items-center gap-2">
              <Phone className="h-4 w-4" /> Phone Number
            </label>
            <Input
              placeholder="+1 (555) 000-0000"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
              className="h-12 rounded-xl text-sm font-medium"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-black text-[#1D4F6D] uppercase tracking-widest flex items-center gap-2">
              <Mail className="h-4 w-4" /> Email Address
            </label>
            <Input
              type="email"
              placeholder="contact@company.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="h-12 rounded-xl text-sm font-medium"
            />
          </div>
        </div>

        <div className="space-y-2 pt-4 border-t border-gray-100">
          <label className="text-sm font-black text-[#1D4F6D] uppercase tracking-widest flex items-center gap-2">
            <MapPin className="h-4 w-4" /> Business Address
          </label>
          <Input
            placeholder="123 Business St, City, State, Zip"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            required
            className="h-12 rounded-xl text-sm font-medium"
          />
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="outline" onClick={onClose} className="h-11 px-6 rounded-xl font-bold">
            Cancel
          </Button>
          <Button type="submit" className="h-11 px-8 rounded-xl bg-[#1D4F6D] hover:bg-[#153a50] text-white font-bold shadow-lg shadow-blue-900/10">
            Create Company
          </Button>
        </div>
      </form>
    </Modal>
  );
}