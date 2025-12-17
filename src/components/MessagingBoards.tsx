import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Search, Trash2, AlertTriangle, CheckCircle } from 'lucide-react';
import { Avatar, AvatarFallback } from './ui/avatar';
import { messagesAPI } from '../services/api';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';

interface Message {
  id: string;
  user: string;
  email: string;
  event: string;
  message: string;
  timestamp: string;
  flagged: boolean;
}

export function MessagingBoards() {
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteMessageId, setDeleteMessageId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        setLoading(true);
        setError('');
        const res = await messagesAPI.list();
        if (res.success) {
          setMessages(res.data);
        } else {
          setError('Failed to load messages');
        }
      } catch (err: any) {
        setError(err.message || 'Failed to load messages');
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, []);

  const filteredMessages = messages.filter(
    (msg) =>
      msg.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      msg.event.toLowerCase().includes(searchQuery.toLowerCase()) ||
      msg.message.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDeleteMessage = () => {
    if (deleteMessageId) {
      setMessages(messages.filter((msg) => msg.id !== deleteMessageId));
      setDeleteMessageId(null);
    }
  };

  const flaggedCount = messages.filter((msg) => msg.flagged).length;

  if (loading) {
    return (
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl mb-2 bg-gradient-to-r from-blue-900 to-orange-600 bg-clip-text text-transparent">Messaging Boards</h1>
          <p className="text-slate-600">Loading messages...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2 bg-gradient-to-r from-blue-900 to-orange-600 bg-clip-text text-transparent">Messaging Boards</h1>
        <p className="text-slate-600">Monitor and moderate event messages</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-blue-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 mb-1">Total Messages</p>
                <p className="text-3xl">{messages.length}</p>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-700 to-blue-800 flex items-center justify-center shadow-lg">
                <CheckCircle className="w-7 h-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg bg-gradient-to-br from-amber-50 to-amber-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 mb-1">Flagged Content</p>
                <p className="text-3xl">{flaggedCount}</p>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center shadow-lg">
                <AlertTriangle className="w-7 h-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg bg-gradient-to-br from-orange-50 to-orange-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 mb-1">Clean Messages</p>
                <p className="text-3xl">{messages.length - flaggedCount}</p>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg">
                <CheckCircle className="w-7 h-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-0 shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Search messages by user, event, or content..."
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
          <div className="space-y-4">
            {filteredMessages.map((msg) => (
              <div
                key={msg.id}
                className={`p-4 rounded-xl border-2 transition-all ${
                  msg.flagged
                    ? 'border-red-200 bg-gradient-to-r from-red-50 to-pink-50 shadow-md'
                    : 'border-slate-100 bg-white shadow-sm hover:shadow-md'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1">
                    <Avatar className="ring-2 ring-orange-200">
                      <AvatarFallback className="bg-gradient-to-br from-blue-700 to-orange-600 text-white">
                        {msg.user.split(' ').map((n) => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p>{msg.user}</p>
                        {msg.flagged && (
                          <Badge variant="destructive" className="flex items-center gap-1 border-0">
                            <AlertTriangle className="w-3 h-3" />
                            Flagged
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-slate-600 mb-2">{msg.email}</p>
                      <Badge variant="outline" className="mb-3 border-orange-300 text-orange-800">
                        {msg.event}
                      </Badge>
                      <p className="text-slate-700 mb-2">{msg.message}</p>
                      <p className="text-sm text-slate-500">{msg.timestamp}</p>
                    </div>
                  </div>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => setDeleteMessageId(msg.id)}
                    className="hover:shadow-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteMessageId !== null} onOpenChange={() => setDeleteMessageId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Message</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this message? This action cannot be undone and the message will be permanently removed from the event board.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteMessage} className="bg-red-600 hover:bg-red-700">
              Delete Message
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}