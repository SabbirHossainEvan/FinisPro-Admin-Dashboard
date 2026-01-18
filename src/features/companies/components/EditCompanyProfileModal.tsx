import { Modal } from '@/shared/components/ui/Modal';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { Label } from '@/shared/components/ui/Label';
import { Textarea } from '@/shared/components/ui/Textarea';
import { Building2, Save, Upload } from 'lucide-react';
import { Company } from '@/shared/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/components/ui/Avatar';

interface EditCompanyProfileModalProps {
    isOpen: boolean;
    onClose: () => void;
    company: Company;
}

export function EditCompanyProfileModal({ isOpen, onClose, company }: EditCompanyProfileModalProps) {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Updating profile for', company.name);
        onClose();
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Edit Company Profile"
            maxWidth="2xl"
            className="p-0 overflow-hidden"
        >
            <div className="bg-[#1D4F6D] p-8 text-white -mt-6 -mx-6 mb-6">
                <div className="flex items-center gap-4">
                    <div className="h-12 w-12 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm">
                        <Building2 className="h-6 w-6 text-white" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold">Company Profile</h2>
                        <p className="text-blue-100/70">Update official information for {company.name}.</p>
                    </div>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8 max-h-[60vh] overflow-y-auto px-1 pr-4">
                {/* Logo Section */}
                <div className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                    <Avatar className="h-24 w-24 rounded-2xl border-4 border-white shadow-xl">
                        <AvatarImage src={company.logo} />
                        <AvatarFallback className="text-2xl font-black bg-blue-50 text-blue-600">
                            {company.name.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                    </Avatar>
                    <div className="space-y-1 text-center sm:text-left">
                        <p className="text-sm font-black text-gray-900">Company Logo</p>
                        <p className="text-xs text-gray-500">Square image, at least 400x400px recommended.</p>
                        <div className="pt-3 flex gap-2 justify-center sm:justify-start">
                            <Button type="button" size="sm" variant="outline" className="h-9 gap-2 border-gray-200 font-bold bg-white">
                                <Upload className="h-3.5 w-3.5" />
                                Upload New
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="name" className="text-xs font-bold text-gray-400 uppercase tracking-widest">Company Name</Label>
                        <Input
                            id="name"
                            defaultValue={company.name}
                            className="h-12 border-gray-100 bg-gray-50 focus:bg-white transition-all rounded-xl font-medium"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="industry" className="text-xs font-bold text-gray-400 uppercase tracking-widest">Industry</Label>
                        <Input
                            id="industry"
                            defaultValue={company.industry || 'Construction'}
                            className="h-12 border-gray-100 bg-gray-50 focus:bg-white transition-all rounded-xl font-medium"
                            required
                        />
                    </div>
                    <div className="space-y-2 sm:col-span-2">
                        <Label htmlFor="description" className="text-xs font-bold text-gray-400 uppercase tracking-widest">Description</Label>
                        <Textarea
                            id="description"
                            defaultValue={company.description}
                            className="min-h-[120px] border-gray-100 bg-gray-50 focus:bg-white transition-all rounded-xl resize-none font-medium leading-relaxed"
                            required
                        />
                    </div>
                </div>

                <div className="space-y-6 pt-6 border-t border-gray-100">
                    <h3 className="text-sm font-black text-[#1D4F6D] uppercase tracking-widest flex items-center gap-2">
                        Contact Details
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="contactName" className="text-xs font-bold text-gray-400 uppercase tracking-widest">Primary Contact</Label>
                            <Input
                                id="contactName"
                                defaultValue={company.contact.name}
                                className="h-12 border-gray-100 bg-gray-50 focus:bg-white transition-all rounded-xl font-medium"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="contactEmail" className="text-xs font-bold text-gray-400 uppercase tracking-widest">Contact Email</Label>
                            <Input
                                id="contactEmail"
                                type="email"
                                defaultValue={company.contact.email}
                                className="h-12 border-gray-100 bg-gray-50 focus:bg-white transition-all rounded-xl font-medium"
                                required
                            />
                        </div>
                        <div className="space-y-2 sm:col-span-2">
                            <Label htmlFor="address" className="text-xs font-bold text-gray-400 uppercase tracking-widest">Office Address</Label>
                            <Input
                                id="address"
                                defaultValue={company.address}
                                className="h-12 border-gray-100 bg-gray-50 focus:bg-white transition-all rounded-xl font-medium"
                                required
                            />
                        </div>
                    </div>
                </div>

                <div className="flex justify-end gap-3 pt-6 border-t border-gray-100 sticky bottom-0 bg-white pb-2 mt-4">
                    <Button type="button" variant="ghost" onClick={onClose} className="px-6 font-bold text-gray-400 hover:text-gray-600">
                        Cancel
                    </Button>
                    <Button type="submit" className="px-10 bg-[#1D4F6D] hover:bg-[#163a50] text-white shadow-xl transition-all font-bold gap-2">
                        <Save className="h-4 w-4" />
                        Save Profile
                    </Button>
                </div>
            </form>
        </Modal>
    );
}
