import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
export function ProjectTimeline() {
  const phases = [{
    name: 'Site Preparation',
    start: 0,
    duration: 15,
    status: 'completed'
  }, {
    name: 'Foundation',
    start: 15,
    duration: 25,
    status: 'in-progress'
  }, {
    name: 'Structural Framing',
    start: 40,
    duration: 30,
    status: 'pending'
  }, {
    name: 'Exterior Finishing',
    start: 70,
    duration: 20,
    status: 'pending'
  }, {
    name: 'Interior Systems',
    start: 90,
    duration: 25,
    status: 'pending'
  }];
  return <Card>
      <CardHeader>
        <CardTitle>Project Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {phases.map((phase, index) => <div key={index} className="relative">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-900">
                  {phase.name}
                </span>
                <span className="text-xs text-gray-500">
                  {phase.duration} days
                </span>
              </div>
              <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${phase.status === 'completed' ? 'bg-green-500' : phase.status === 'in-progress' ? 'bg-blue-600' : 'bg-gray-300'}`} style={{
              width: `${phase.duration / 120 * 100}%`,
              marginLeft: `${phase.start / 120 * 100}%`
            }} />
              </div>
            </div>)}

          {/* Timeline Axis */}
          <div className="flex justify-between border-t border-gray-100 pt-4 text-xs text-gray-400">
            <span>Day 0</span>
            <span>Day 30</span>
            <span>Day 60</span>
            <span>Day 90</span>
            <span>Day 120</span>
          </div>
        </div>
      </CardContent>
    </Card>;
}