import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Search, Eye, Ban, CheckCircle, Mail, Calendar, MessageSquare } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Avatar, AvatarFallback } from './ui/avatar';
import { usersAPI } from '../services/api';

interface User {
  id: string;
  name: string;
  email: string;
  status: 'active' | 'blocked';
  joinDate?: string;
  eventsAttended?: number;
  messagesCount?: number;
  lastActive?: string;
}

export function Users() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError('');
        const res = await usersAPI.list();
        if (res.success) {
          const mapped = res.data.map((u) => ({
            id: u.id,
            name: u.name || 'User',
            email: u.email || '—',
            status: u.isActive === false ? 'blocked' : 'active',
            joinDate: u.createdAt ? new Date(u.createdAt).toLocaleDateString() : '—',
            eventsAttended: 0,
            messagesCount: 0,
            lastActive: u.lastLoginAt
              ? new Date(u.lastLoginAt).toLocaleString()
              : '—',
          }));
          setUsers(mapped);
        } else {
          setError('Failed to load users');
        }
      } catch (err: any) {
        setError(err.message || 'Failed to load users');
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleUserStatus = (userId: string) => {
    setUsers(
      users.map((user) =>
        user.id === userId
          ? { ...user, status: user.status === 'active' ? 'blocked' : 'active' }
          : user
      )
    );
    if (selectedUser?.id === userId) {
      setSelectedUser({
        ...selectedUser,
        status: selectedUser.status === 'active' ? 'blocked' : 'active',
      });
    }
  };

  const userEvents = [
    { name: 'Tech Summit 2025', date: '2024-11-20', role: 'Attendee' },
    { name: 'Design Workshop', date: '2024-10-15', role: 'Speaker' },
    { name: 'Networking Night', date: '2024-09-30', role: 'Attendee' },
  ];

  const userActivities = [
    { action: 'Posted message in Tech Summit', time: '2 hours ago' },
    { action: 'Registered for new event', time: '1 day ago' },
    { action: 'Updated profile information', time: '3 days ago' },
  ];

  if (loading) {
    return (
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl mb-2 bg-gradient-to-r from-blue-900 to-orange-600 bg-clip-text text-transparent">Users Management</h1>
          <p className="text-slate-600">Loading users...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2 bg-gradient-to-r from-blue-900 to-orange-600 bg-clip-text text-transparent">Users Management</h1>
        <p className="text-slate-600">Manage and monitor user accounts</p>
      </div>

      <Card className="border-0 shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Search users by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-11 border-slate-200"
              />
            </div>
          </div>
          {error && (
            <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-200 mt-3">
              {error}
            </p>
          )}
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left p-4 text-slate-600">User</th>
                  <th className="text-left p-4 text-slate-600">Status</th>
                  <th className="text-left p-4 text-slate-600">Join Date</th>
                  <th className="text-left p-4 text-slate-600">Events</th>
                  <th className="text-left p-4 text-slate-600">Messages</th>
                  <th className="text-left p-4 text-slate-600">Last Active</th>
                  <th className="text-left p-4 text-slate-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b border-slate-100 hover:bg-gradient-to-r hover:from-blue-50 hover:to-orange-50 transition-all">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="ring-2 ring-orange-200">
                          <AvatarFallback className="bg-gradient-to-br from-blue-700 to-orange-600 text-white">
                            {user.name.split(' ').map((n) => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p>{user.name}</p>
                          <p className="text-sm text-slate-600">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge variant={user.status === 'active' ? 'default' : 'destructive'} className={user.status === 'active' ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-0' : 'border-0'}>
                        {user.status}
                      </Badge>
                    </td>
                    <td className="p-4 text-slate-600">{user.joinDate}</td>
                    <td className="p-4">{user.eventsAttended}</td>
                    <td className="p-4">{user.messagesCount}</td>
                    <td className="p-4 text-slate-600">{user.lastActive}</td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setSelectedUser(user)}
                          className="hover:bg-orange-50 hover:text-orange-600 hover:border-orange-300"
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant={user.status === 'active' ? 'destructive' : 'default'}
                          onClick={() => toggleUserStatus(user.id)}
                          className={user.status !== 'active' ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700' : ''}
                        >
                          {user.status === 'active' ? (
                            <Ban className="w-4 h-4" />
                          ) : (
                            <CheckCircle className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* User Details Dialog */}
      <Dialog open={selectedUser !== null} onOpenChange={() => setSelectedUser(null)}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto border-0 shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">User Details</DialogTitle>
            <DialogDescription>Detailed information about the user</DialogDescription>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-6 pb-4">
              <div className="flex items-center gap-4 p-6 bg-gradient-to-r from-blue-100 to-orange-100 rounded-2xl">
                <Avatar className="w-16 h-16 ring-4 ring-white">
                  <AvatarFallback className="bg-gradient-to-br from-blue-700 to-orange-600 text-white text-xl">
                    {selectedUser.name.split(' ').map((n) => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-xl mb-1">{selectedUser.name}</h3>
                  <div className="flex items-center gap-2 text-slate-600">
                    <Mail className="w-4 h-4" />
                    {selectedUser.email}
                  </div>
                  <Badge
                    variant={selectedUser.status === 'active' ? 'default' : 'destructive'}
                    className={`mt-2 border-0 ${selectedUser.status === 'active' ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-100' : ''}`}
                  >
                    {selectedUser.status}
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <Card className="border-0 shadow-md bg-gradient-to-br from-blue-50 to-blue-100">
                  <CardContent className="p-4 text-center">
                    <Calendar className="w-6 h-6 text-blue-700 mx-auto mb-2" />
                    <p className="text-2xl mb-1">{selectedUser.eventsAttended}</p>
                    <p className="text-sm text-slate-600">Events Attended</p>
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-md bg-gradient-to-br from-orange-50 to-orange-100">
                  <CardContent className="p-4 text-center">
                    <MessageSquare className="w-6 h-6 text-orange-700 mx-auto mb-2" />
                    <p className="text-2xl mb-1">{selectedUser.messagesCount}</p>
                    <p className="text-sm text-slate-600">Messages Sent</p>
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-md bg-gradient-to-br from-emerald-50 to-emerald-100">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-6 h-6 text-emerald-600 mx-auto mb-2" />
                    <p className="text-sm mb-1">{selectedUser.joinDate}</p>
                    <p className="text-sm text-slate-600">Join Date</p>
                  </CardContent>
                </Card>
              </div>

              <div>
                <h4 className="mb-3">Events</h4>
                <div className="space-y-2">
                  {userEvents.map((event, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gradient-to-r from-slate-50 to-orange-50 rounded-xl border border-slate-100">
                      <div>
                        <p>{event.name}</p>
                        <p className="text-sm text-slate-600">{event.date}</p>
                      </div>
                      <Badge variant="outline" className="border-blue-300 text-blue-800">{event.role}</Badge>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-3">Recent Activities</h4>
                <div className="space-y-2">
                  {userActivities.map((activity, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-gradient-to-r from-slate-50 to-blue-50 rounded-xl">
                      <div className="w-2 h-2 bg-gradient-to-r from-blue-800 to-orange-600 rounded-full mt-2"></div>
                      <div className="flex-1">
                        <p>{activity.action}</p>
                        <p className="text-sm text-slate-600">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <Button
                  variant={selectedUser.status === 'active' ? 'destructive' : 'default'}
                  onClick={() => toggleUserStatus(selectedUser.id)}
                  className={`flex-1 ${selectedUser.status !== 'active' ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700' : ''}`}
                >
                  {selectedUser.status === 'active' ? 'Block User' : 'Unblock User'}
                </Button>
                <Button variant="outline" onClick={() => setSelectedUser(null)} className="flex-1">
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}