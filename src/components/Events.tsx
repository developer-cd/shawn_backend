import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Search, Eye, Calendar, MapPin, Users, MessageSquare } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback } from './ui/avatar';
import { eventsAPI } from '../services/api';

interface Event {
  id: string;
  name: string;
  date: string;
  location: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  attendees: number;
  messages: number;
  category: string;
}

export function Events() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        setError('');
        const res = await eventsAPI.list();
        if (res.success) {
          setEvents(res.data);
        } else {
          setError('Failed to load events');
        }
      } catch (err: any) {
        setError(err.message || 'Failed to load events');
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const filteredEvents = events.filter(
    (event) =>
      event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const attendees = [
    { name: 'Sarah Johnson', email: 'sarah.j@example.com', status: 'checked-in' },
    { name: 'Mike Chen', email: 'mike.chen@example.com', status: 'registered' },
    { name: 'Emma Davis', email: 'emma.d@example.com', status: 'checked-in' },
    { name: 'James Wilson', email: 'j.wilson@example.com', status: 'registered' },
    { name: 'Lisa Martinez', email: 'lisa.m@example.com', status: 'checked-in' },
  ];

  const messageHistory = [
    { user: 'Sarah Johnson', message: 'Looking forward to the keynote!', time: '10:30 AM' },
    { user: 'Mike Chen', message: 'Anyone interested in grabbing coffee after?', time: '10:45 AM' },
    { user: 'Emma Davis', message: 'Great session on AI trends', time: '11:20 AM' },
    { user: 'James Wilson', message: 'Where is the networking session?', time: '11:35 AM' },
    { user: 'Lisa Martinez', message: 'Thanks for organizing this event!', time: '12:00 PM' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming':
        return 'bg-blue-100 text-blue-800 hover:bg-blue-100';
      case 'ongoing':
        return 'bg-orange-100 text-orange-800 hover:bg-orange-100';
      case 'completed':
        return 'bg-slate-100 text-slate-700 hover:bg-slate-100';
      default:
        return '';
    }
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl mb-2 bg-gradient-to-r from-blue-900 to-orange-600 bg-clip-text text-transparent">Events Management</h1>
          <p className="text-slate-600">Loading events...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2 bg-gradient-to-r from-blue-900 to-orange-600 bg-clip-text text-transparent">Events Management</h1>
        <p className="text-slate-600">View and manage all events</p>
      </div>

      <Card className="border-0 shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Search events by name, location, or category..."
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <Card key={event.id} className="hover:shadow-2xl transition-all hover:-translate-y-2 border-0 shadow-lg bg-gradient-to-br from-white to-slate-50">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <Badge className={`${getStatusColor(event.status)} border-0`}>
                      {event.status}
                    </Badge>
                    <Badge variant="outline" className="border-orange-300 text-orange-800">{event.category}</Badge>
                  </div>
                  
                  <h3 className="text-xl mb-4">{event.name}</h3>
                  
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2 text-slate-600">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{event.location}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-4 pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                        <Users className="w-4 h-4 text-blue-700" />
                      </div>
                      <span className="text-sm">{event.attendees}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center">
                        <MessageSquare className="w-4 h-4 text-orange-700" />
                      </div>
                      <span className="text-sm">{event.messages}</span>
                    </div>
                  </div>

                  <Button
                    className="w-full bg-gradient-to-r from-blue-800 to-orange-600 hover:from-blue-900 hover:to-orange-700 text-white shadow-lg shadow-orange-500/30"
                    onClick={() => setSelectedEvent(event)}
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Event Details Dialog */}
      <Dialog open={selectedEvent !== null} onOpenChange={() => setSelectedEvent(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto border-0 shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">Event Details</DialogTitle>
            <DialogDescription>Comprehensive event information and management</DialogDescription>
          </DialogHeader>
          {selectedEvent && (
            <div className="space-y-6">
              <div className="p-6 bg-gradient-to-r from-blue-100 to-orange-100 rounded-2xl">
                <div className="flex items-center gap-3 mb-4">
                  <h3 className="text-2xl">{selectedEvent.name}</h3>
                  <Badge className={`${getStatusColor(selectedEvent.status)} border-0`}>
                    {selectedEvent.status}
                  </Badge>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 text-slate-600">
                    <Calendar className="w-5 h-5" />
                    <span>{selectedEvent.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <MapPin className="w-5 h-5" />
                    <span>{selectedEvent.location}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Card className="border-0 shadow-md bg-gradient-to-br from-blue-50 to-blue-100">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-700 mx-auto mb-2" />
                    <p className="text-3xl mb-1">{selectedEvent.attendees}</p>
                    <p className="text-sm text-slate-600">Total Attendees</p>
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-md bg-gradient-to-br from-orange-50 to-orange-100">
                  <CardContent className="p-4 text-center">
                    <MessageSquare className="w-8 h-8 text-orange-700 mx-auto mb-2" />
                    <p className="text-3xl mb-1">{selectedEvent.messages}</p>
                    <p className="text-sm text-slate-600">Messages</p>
                  </CardContent>
                </Card>
              </div>

              <Tabs defaultValue="attendees">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="attendees">Attendees</TabsTrigger>
                  <TabsTrigger value="messages">Message History</TabsTrigger>
                </TabsList>
                
                <TabsContent value="attendees" className="space-y-4">
                  {attendees.map((attendee, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-slate-50 to-orange-50 rounded-xl border border-slate-100">
                      <div className="flex items-center gap-3">
                        <Avatar className="ring-2 ring-orange-200">
                          <AvatarFallback className="bg-gradient-to-br from-blue-700 to-orange-600 text-white">
                            {attendee.name.split(' ').map((n) => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p>{attendee.name}</p>
                          <p className="text-sm text-slate-600">{attendee.email}</p>
                        </div>
                      </div>
                      <Badge
                        className={`border-0 ${
                          attendee.status === 'checked-in'
                            ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-100'
                            : 'bg-blue-100 text-blue-700 hover:bg-blue-100'
                        }`}
                      >
                        {attendee.status}
                      </Badge>
                    </div>
                  ))}
                </TabsContent>
                
                <TabsContent value="messages" className="space-y-4">
                  {messageHistory.map((msg, index) => (
                    <div key={index} className="p-4 bg-gradient-to-r from-slate-50 to-blue-50 rounded-xl border border-slate-100">
                      <div className="flex items-center justify-between mb-2">
                        <p>{msg.user}</p>
                        <span className="text-sm text-slate-600">{msg.time}</span>
                      </div>
                      <p className="text-slate-700">{msg.message}</p>
                    </div>
                  ))}
                </TabsContent>
              </Tabs>

              <Button variant="outline" onClick={() => setSelectedEvent(null)} className="w-full">
                Close
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}