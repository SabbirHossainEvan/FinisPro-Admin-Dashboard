import { useState } from 'react';
import { Tabs } from '@/shared/components/ui/Tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/shared/components/ui/Card';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { Switch } from '@/shared/components/ui/Switch';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/components/ui/Avatar';
import { PageHeader } from '@/shared/components/ui/PageHeader';
import { Select } from '@/shared/components/ui/Select';
import { User, Bell, Shield, Globe, Building2, Save, Smartphone, Settings } from 'lucide-react';
export function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  const [isLoading, setIsLoading] = useState(false);
  const handleSave = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // In a real app, we would show a toast here
    }, 1000);
  };
  return <div className="space-y-8 max-w-5xl mx-auto">
    <PageHeader
      title="Settings"
      description="Manage your account settings and preferences"
      icon={Settings}
    />

    <Tabs activeTab={activeTab} onTabChange={setActiveTab} tabs={[{
      id: 'profile',
      label: 'Profile',
      icon: <User className="h-4 w-4" />
    }, {
      id: 'account',
      label: 'Account',
      icon: <Building2 className="h-4 w-4" />
    }, {
      id: 'notifications',
      label: 'Notifications',
      icon: <Bell className="h-4 w-4" />
    }, {
      id: 'security',
      label: 'Security',
      icon: <Shield className="h-4 w-4" />
    }, {
      id: 'preferences',
      label: 'Preferences',
      icon: <Globe className="h-4 w-4" />
    }]} />

    {/* Profile Tab */}
    {activeTab === 'profile' && <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
          <CardDescription>
            Update your photo and personal details.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-6">
            <Avatar className="h-24 w-24 border-4 border-white shadow-lg">
              <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026704d" />
              <AvatarFallback>FK</AvatarFallback>
            </Avatar>
            <div className="space-y-2">
              <div className="flex gap-3">
                <Button variant="outline" size="sm">
                  Change Photo
                </Button>
                <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50">
                  Remove
                </Button>
              </div>
              <p className="text-xs text-gray-500">
                JPG, GIF or PNG. Max size of 800K
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                First Name
              </label>
              <Input defaultValue="Fajar" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Last Name
              </label>
              <Input defaultValue="Kun" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Email Address
              </label>
              <Input defaultValue="fajar@finis.com" type="email" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Phone Number
              </label>
              <Input defaultValue="+1 (555) 123-4567" type="tel" />
            </div>
            <div className="col-span-full space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Bio
              </label>
              <textarea className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" defaultValue="Senior Construction Manager with 10+ years of experience in commercial and residential projects." />
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <Button onClick={handleSave} disabled={isLoading} className="gap-2">
              <Save className="h-4 w-4" />
              {isLoading ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>}

    {/* Account Tab */}
    {activeTab === 'account' && <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Company Information</CardTitle>
          <CardDescription>
            Details about your organization and role.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Company Name
              </label>
              <Input defaultValue="Finis Ltd." disabled className="bg-gray-50" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Your Role
              </label>
              <Input defaultValue="Super Admin" disabled className="bg-gray-50" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Department
              </label>
              <Input defaultValue="Management" disabled className="bg-gray-50" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Employee ID
              </label>
              <Input defaultValue="EMP-2024-001" disabled className="bg-gray-50" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-red-100">
        <CardHeader>
          <CardTitle className="text-red-600">Danger Zone</CardTitle>
          <CardDescription>
            Irreversible actions for your account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 border border-red-100 rounded-lg bg-red-50/50">
            <div>
              <h4 className="font-medium text-red-900">
                Deactivate Account
              </h4>
              <p className="text-sm text-red-700">
                Temporarily disable your account and hide your profile.
              </p>
            </div>
            <Button variant="destructive">Deactivate</Button>
          </div>
        </CardContent>
      </Card>
    </div>}

    {/* Notifications Tab */}
    {activeTab === 'notifications' && <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Email Notifications</CardTitle>
          <CardDescription>
            Choose what you want to receive via email.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <label className="text-sm font-medium text-gray-900">
                  Project Updates
                </label>
                <p className="text-xs text-gray-500">
                  Receive emails about project milestones and changes.
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <label className="text-sm font-medium text-gray-900">
                  Safety Alerts
                </label>
                <p className="text-xs text-gray-500">
                  Get notified immediately about safety incidents.
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <label className="text-sm font-medium text-gray-900">
                  Workforce Updates
                </label>
                <p className="text-xs text-gray-500">
                  Daily summaries of attendance and shifts.
                </p>
              </div>
              <Switch />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <label className="text-sm font-medium text-gray-900">
                  Financial Reports
                </label>
                <p className="text-xs text-gray-500">
                  Weekly budget and expense reports.
                </p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Push Notifications</CardTitle>
          <CardDescription>
            Manage real-time alerts on your devices.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <label className="text-sm font-medium text-gray-900">
                  Enable Push Notifications
                </label>
                <p className="text-xs text-gray-500">
                  Receive notifications on your desktop and mobile.
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <label className="text-sm font-medium text-gray-900">
                  Sound
                </label>
                <p className="text-xs text-gray-500">
                  Play a sound for incoming notifications.
                </p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>}

    {/* Security Tab */}
    {activeTab === 'security' && <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Password & Authentication</CardTitle>
          <CardDescription>
            Manage your login security preferences.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Current Password
                </label>
                <Input type="password" placeholder="••••••••" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  New Password
                </label>
                <Input type="password" placeholder="••••••••" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Confirm New Password
                </label>
                <Input type="password" placeholder="••••••••" />
              </div>
            </div>
            <div className="pt-2">
              <Button variant="outline">Update Password</Button>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <label className="text-sm font-medium text-gray-900">
                  Two-Factor Authentication
                </label>
                <p className="text-xs text-gray-500">
                  Add an extra layer of security to your account.
                </p>
              </div>
              <Switch />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Active Sessions</CardTitle>
          <CardDescription>
            Devices currently logged into your account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-md shadow-sm">
                  <Smartphone className="h-5 w-5 text-gray-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    MacBook Pro
                  </p>
                  <p className="text-xs text-gray-500">
                    San Francisco, US • Active now
                  </p>
                </div>
              </div>
              <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                Current
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-md shadow-sm">
                  <Smartphone className="h-5 w-5 text-gray-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    iPhone 13 Pro
                  </p>
                  <p className="text-xs text-gray-500">
                    San Francisco, US • 2 hours ago
                  </p>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                Revoke
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>}

    {/* Preferences Tab */}
    {activeTab === 'preferences' && <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Regional Settings</CardTitle>
          <CardDescription>
            Customize your language and time preferences.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Language
              </label>
              <Select options={[{
                label: 'English (US)',
                value: 'en-US'
              }, {
                label: 'English (UK)',
                value: 'en-UK'
              }, {
                label: 'Spanish',
                value: 'es'
              }, {
                label: 'French',
                value: 'fr'
              }]} value="en-US" onChange={() => { }} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Timezone
              </label>
              <Select options={[{
                label: 'Pacific Time (PT)',
                value: 'PT'
              }, {
                label: 'Eastern Time (ET)',
                value: 'ET'
              }, {
                label: 'Greenwich Mean Time (GMT)',
                value: 'GMT'
              }]} value="PT" onChange={() => { }} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Date Format
              </label>
              <Select options={[{
                label: 'MM/DD/YYYY',
                value: 'mdy'
              }, {
                label: 'DD/MM/YYYY',
                value: 'dmy'
              }, {
                label: 'YYYY-MM-DD',
                value: 'ymd'
              }]} value="mdy" onChange={() => { }} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Currency
              </label>
              <Select options={[{
                label: 'USD ($)',
                value: 'usd'
              }, {
                label: 'EUR (€)',
                value: 'eur'
              }, {
                label: 'GBP (£)',
                value: 'gbp'
              }]} value="usd" onChange={() => { }} />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>
            Customize how the application looks.
          </CardDescription>
        </CardHeader>
        <CardContent>

        </CardContent>
      </Card>
    </div>}
  </div>;
}