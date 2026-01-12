import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Tabs } from '../components/ui/Tabs';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { ArrowLeft, MapPin, Calendar, User, FileText, AlertTriangle } from 'lucide-react';
export function IncidentDetailPage() {
  const {
    id
  } = useParams();
  const navigate = useNavigate();
  return <div className="space-y-8">
      {/* Breadcrumb & Header */}
      <div>
        <button onClick={() => navigate('/safety')} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 mb-4">
          <ArrowLeft className="h-4 w-4" />
          Back to Safety Dashboard
        </button>
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold text-gray-900">
                Incident {id || 'INC-2024-001'}
              </h1>
              <Badge variant="warning">High Severity</Badge>
              <Badge variant="secondary">Under Investigation</Badge>
            </div>
            <p className="text-gray-500">
              Reported on March 15, 2024 at 10:30 AM
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">Export Report</Button>
            <Button>Update Status</Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <Tabs tabs={[{
      id: 'details',
      label: 'Details',
      content: <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Incident Description</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 leading-relaxed">
                        Worker slipped on wet surface near the mixing station in
                        Zone 3. The area had recently been cleaned but no
                        warning signs were placed. Worker sustained a minor
                        ankle sprain and was sent to the onsite medical station
                        for evaluation.
                      </p>

                      <div className="mt-6 grid grid-cols-2 gap-6">
                        <div>
                          <h4 className="text-sm font-medium text-gray-900 mb-2">
                            Type
                          </h4>
                          <div className="flex items-center gap-2 text-gray-600">
                            <AlertTriangle className="h-4 w-4" />
                            Injury
                          </div>
                        </div>
                        <div>
                          <h4 className="text-sm font-medium text-gray-900 mb-2">
                            Location
                          </h4>
                          <div className="flex items-center gap-2 text-gray-600">
                            <MapPin className="h-4 w-4" />
                            Site A - Zone 3
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Investigation Notes</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-gray-900">
                              Initial Findings
                            </span>
                            <span className="text-xs text-gray-500">
                              March 15, 11:00 AM
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">
                            Confirmed that cleaning crew had just finished the
                            area. Warning signs were available in the supply
                            closet but not deployed.
                          </p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-gray-900">
                              Witness Statement
                            </span>
                            <span className="text-xs text-gray-500">
                              March 15, 11:15 AM
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">
                            Mike Ross (Witness): "I saw him walking towards the
                            mixer and he just lost his footing. The floor was
                            definitely wet and I didn't see any cones."
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Involved Parties</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                            <User className="h-5 w-5 text-gray-500" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">
                              John Smith
                            </p>
                            <p className="text-xs text-gray-500">
                              Injured Party
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                            <User className="h-5 w-5 text-gray-500" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">
                              Mike Ross
                            </p>
                            <p className="text-xs text-gray-500">Witness</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Attachments</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <button className="flex w-full items-center gap-3 rounded-lg border border-gray-200 p-3 hover:bg-gray-50">
                          <FileText className="h-5 w-5 text-blue-500" />
                          <div className="text-left">
                            <p className="text-sm font-medium text-gray-900">
                              Incident_Report.pdf
                            </p>
                            <p className="text-xs text-gray-500">2.4 MB</p>
                          </div>
                        </button>
                        <button className="flex w-full items-center gap-3 rounded-lg border border-gray-200 p-3 hover:bg-gray-50">
                          <FileText className="h-5 w-5 text-blue-500" />
                          <div className="text-left">
                            <p className="text-sm font-medium text-gray-900">
                              Site_Photos.zip
                            </p>
                            <p className="text-xs text-gray-500">15.8 MB</p>
                          </div>
                        </button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
    }, {
      id: 'actions',
      label: 'Corrective Actions',
      content: <Card>
                <CardContent className="p-6">
                  <p className="text-gray-500">Corrective actions content...</p>
                </CardContent>
              </Card>
    }]} />
    </div>;
}