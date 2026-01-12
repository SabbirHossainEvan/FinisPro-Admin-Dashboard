import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Search, Rocket, ClipboardList, Users, ShieldCheck, Wallet, FileText, MessageSquare, Phone, Mail, ChevronDown, ChevronUp } from 'lucide-react';
const categories = [{
  icon: Rocket,
  title: 'Getting Started',
  description: 'Learn the basics of Finis platform and set up your account.',
  articles: 5
}, {
  icon: ClipboardList,
  title: 'Project Management',
  description: 'Create projects, manage timelines, and track progress.',
  articles: 12
}, {
  icon: Users,
  title: 'Workforce',
  description: 'Manage employees, schedules, and payroll.',
  articles: 8
}, {
  icon: ShieldCheck,
  title: 'Safety & Compliance',
  description: 'Report incidents and manage safety inspections.',
  articles: 10
}, {
  icon: Wallet,
  title: 'Finance & Budget',
  description: 'Track expenses, invoices, and project budgets.',
  articles: 7
}, {
  icon: FileText,
  title: 'Documents',
  description: 'Upload, organize, and share project files.',
  articles: 6
}];
const faqs = [{
  question: 'How do I reset my password?',
  answer: 'You can reset your password by going to the Settings page > Security tab. If you cannot log in, click "Forgot Password" on the login screen.'
}, {
  question: 'Can I export project reports?',
  answer: 'Yes, you can export reports from the Analytics page or directly from the Project Detail page using the "Export" button.'
}, {
  question: 'How do I add a new user?',
  answer: 'To add a new user, navigate to Settings > Team Management (Admin only) or invite them directly to a project from the Project Detail page.'
}, {
  question: 'Is my data secure?',
  answer: 'Yes, we use industry-standard encryption for all data. You can also enable Two-Factor Authentication in your Security settings for added protection.'
}];
export function HelpCenterPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  return <div className="space-y-12 max-w-6xl mx-auto pb-12">
      {/* Hero Section */}
      <div className="text-center space-y-6 py-12 px-4 bg-gradient-to-b from-blue-50 to-transparent rounded-3xl">
        <h1 className="text-4xl font-bold text-gray-900">
          How can we help you?
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Search our knowledge base or browse categories to find the answers you
          need.
        </p>
        <div className="max-w-xl mx-auto relative">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <Input placeholder="Search for articles, guides, and more..." className="pl-12 h-12 text-lg shadow-sm border-gray-200" />
        </div>
      </div>

      {/* Categories Grid */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Browse by Category
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer group">
              <CardContent className="p-6 space-y-4">
                <div className="h-12 w-12 rounded-xl bg-blue-50 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                  <category.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-900 mb-2">
                    {category.title}
                  </h3>
                  <p className="text-gray-500 text-sm">
                    {category.description}
                  </p>
                </div>
                <div className="text-sm font-medium text-primary group-hover:underline">
                  {category.articles} articles
                </div>
              </CardContent>
            </Card>)}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => <div key={index} className="border border-gray-200 rounded-xl overflow-hidden bg-white">
                <button onClick={() => setOpenFaq(openFaq === index ? null : index)} className="w-full flex items-center justify-between p-4 text-left font-medium text-gray-900 hover:bg-gray-50 transition-colors">
                  {faq.question}
                  {openFaq === index ? <ChevronUp className="h-5 w-5 text-gray-500" /> : <ChevronDown className="h-5 w-5 text-gray-500" />}
                </button>
                {openFaq === index && <div className="p-4 pt-0 text-gray-600 bg-gray-50/50 border-t border-gray-100">
                    {faq.answer}
                  </div>}
              </div>)}
          </div>
        </div>

        {/* Contact Support */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">Still need help?</h2>
          <Card className="bg-primary text-white border-none">
            <CardContent className="p-6 space-y-6">
              <p className="text-blue-100">
                Our support team is available 24/7 to assist you with any
                issues.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-blue-200">Email Support</p>
                    <p className="font-medium">support@finis.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-blue-200">Phone Support</p>
                    <p className="font-medium">+1 (555) 123-4567</p>
                  </div>
                </div>
              </div>
              <Button className="w-full bg-white text-primary hover:bg-blue-50 border-none">
                <MessageSquare className="h-4 w-4 mr-2" />
                Start Live Chat
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>;
}