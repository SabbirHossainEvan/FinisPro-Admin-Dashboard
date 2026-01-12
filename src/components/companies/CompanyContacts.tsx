import React from 'react';
import { Plus, Mail, Phone, MoreHorizontal } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card, CardContent } from '../ui/Card';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { Dropdown } from '../ui/Dropdown';
const contacts = [{
  id: 1,
  name: 'John Smith',
  role: 'Project Manager',
  email: 'john.smith@acme.com',
  phone: '+1 (555) 123-4567',
  avatar: 'https://i.pravatar.cc/150?u=john',
  primary: true
}, {
  id: 2,
  name: 'Sarah Johnson',
  role: 'Site Supervisor',
  email: 'sarah.j@acme.com',
  phone: '+1 (555) 234-5678',
  avatar: 'https://i.pravatar.cc/150?u=sarah',
  primary: false
}, {
  id: 3,
  name: 'Mike Wilson',
  role: 'Safety Officer',
  email: 'mike.w@acme.com',
  phone: '+1 (555) 345-6789',
  avatar: 'https://i.pravatar.cc/150?u=mike',
  primary: false
}];
export function CompanyContacts() {
  return <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Key Contacts</h3>
        <Button size="sm" className="gap-2">
          <Plus className="h-4 w-4" />
          Add Contact
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {contacts.map(contact => <Card key={contact.id} className="group relative overflow-hidden transition-all hover:shadow-md">
            <CardContent className="p-6">
              <div className="absolute right-4 top-4">
                <Dropdown trigger={<button className="text-gray-400 hover:text-gray-600">
                      <MoreHorizontal className="h-5 w-5" />
                    </button>} items={[{
              label: 'Edit Contact',
              onClick: () => {}
            }, {
              label: 'Send Email',
              onClick: () => {}
            }, {
              label: 'Remove',
              onClick: () => {},
              variant: 'destructive'
            }]} />
              </div>

              <div className="flex flex-col items-center text-center">
                <Avatar className="h-20 w-20 border-4 border-white shadow-sm">
                  <AvatarImage src={contact.avatar} />
                  <AvatarFallback>{contact.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="mt-4">
                  <h4 className="text-lg font-semibold text-gray-900">
                    {contact.name}
                  </h4>
                  <p className="text-sm text-gray-500">{contact.role}</p>
                </div>
                {contact.primary && <Badge variant="secondary" className="mt-2 bg-blue-50 text-blue-700 border-blue-100">
                    Primary Contact
                  </Badge>}

                <div className="mt-6 flex w-full gap-2">
                  <Button variant="outline" className="flex-1 gap-2 text-xs" size="sm">
                    <Mail className="h-3 w-3" />
                    Email
                  </Button>
                  <Button variant="outline" className="flex-1 gap-2 text-xs" size="sm">
                    <Phone className="h-3 w-3" />
                    Call
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>)}
      </div>
    </div>;
}