import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/Card';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/components/ui/Avatar';
import { Badge } from '@/shared/components/ui/Badge';

const activities = [{
  id: 1,
  user: {
    name: 'Sarah Connor',
    image: 'https://i.pravatar.cc/150?u=1'
  },
  action: 'completed task',
  target: 'Foundation Pouring - Sector A',
  time: '2 mins ago',
  project: 'Skyline Tower',
  type: 'success'
}, {
  id: 2,
  user: {
    name: 'Mike Ross',
    image: 'https://i.pravatar.cc/150?u=2'
  },
  action: 'uploaded report',
  target: 'Monthly Workforce Schedule',
  time: '15 mins ago',
  project: 'Harbor View',
  type: 'info'
}, {
  id: 3,
  user: {
    name: 'Jessica Pearson',
    image: 'https://i.pravatar.cc/150?u=3'
  },
  action: 'flagged issue',
  target: 'Material Shortage - Steel Beams',
  time: '1 hour ago',
  project: 'Skyline Tower',
  type: 'warning'
}, {
  id: 4,
  user: {
    name: 'Harvey Specter',
    image: 'https://i.pravatar.cc/150?u=4'
  },
  action: 'approved payroll',
  target: 'Week 42 - Installers Team',
  time: '2 hours ago',
  project: 'Global',
  type: 'success'
}];
export function ActivityFeed() {
  return <Card className="h-full">
    <CardHeader className="flex flex-row items-center justify-between pb-4 bg-gray-50/30">
      <CardTitle className="text-lg font-bold text-gray-900 tracking-tight">
        Recent Activity
      </CardTitle>
    </CardHeader>
    <CardContent className="px-6 pb-6 pt-0">
      <div className="space-y-6">
        {activities.map((activity, index) => <div key={activity.id} className="relative flex gap-4">
          {index !== activities.length - 1 && <div className="absolute left-5 top-10 h-full w-px bg-gray-100" />}
          <Avatar className="h-10 w-10 border border-gray-100">
            <AvatarImage src={activity.user.image} />
            <AvatarFallback>{activity.user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-900">
                {activity.user.name}{' '}
                <span className="font-normal text-gray-500">
                  {activity.action}
                </span>
              </p>
              <span className="text-xs text-gray-400">{activity.time}</span>
            </div>
            <p className="mt-1 text-sm font-medium text-primary">
              {activity.target}
            </p>
            <div className="mt-2 flex items-center gap-2">
              <Badge variant="secondary" className="bg-gray-100 text-gray-600 hover:bg-gray-200">
                {activity.project}
              </Badge>
            </div>
          </div>
        </div>)}
      </div>
    </CardContent>
  </Card>;
}