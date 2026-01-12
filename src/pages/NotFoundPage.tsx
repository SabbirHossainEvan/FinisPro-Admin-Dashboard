import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Search, ArrowLeft, AlertCircle } from 'lucide-react';
export function NotFoundPage() {
  return <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
      <div className="h-24 w-24 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-8 animate-in zoom-in duration-300">
        <AlertCircle className="h-12 w-12" />
      </div>

      <h1 className="text-4xl font-bold text-gray-900 mb-4">Page Not Found</h1>
      <p className="text-xl text-gray-600 max-w-md mb-8">
        The page you are looking for doesn't exist or has been moved to a new
        location.
      </p>

      <div className="w-full max-w-md space-y-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input placeholder="Search for pages..." className="pl-10" />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/">
            <Button size="lg" className="w-full sm:w-auto gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>
          </Link>
          <Link to="/help">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              Visit Help Center
            </Button>
          </Link>
        </div>
      </div>
    </div>;
}