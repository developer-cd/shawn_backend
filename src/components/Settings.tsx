import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Avatar, AvatarFallback } from './ui/avatar';
import { User, Mail, Lock, Bell, Shield, Save } from 'lucide-react';
import { Separator } from './ui/separator';
import { settingsAPI } from '../services/api';

export function Settings() {
  const [name, setName] = useState('Admin User');
  const [email, setEmail] = useState('admin@example.com');
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [contentModeration, setContentModeration] = useState(true);
  const [twoFactorAuth, setTwoFactorAuth] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPrefs, setSavingPrefs] = useState(false);
  const [savingSecurity, setSavingSecurity] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const [me, prefs] = await Promise.all([settingsAPI.getMe(), settingsAPI.getPreferences()]);
        if (me.success) {
          setName(me.data.name || 'Admin User');
          setEmail(me.data.email || '');
        }
        if (prefs.success) {
          setEmailNotifications(prefs.data.emailNotifications);
          setContentModeration(prefs.data.contentAlerts);
          setTwoFactorAuth(prefs.data.twoFactorAuth);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleSaveProfile = async () => {
    try {
      setSavingProfile(true);
      await settingsAPI.updateMe({ name, email });
      alert('Profile settings saved successfully!');
    } catch (err: any) {
      alert(err.message || 'Failed to save profile');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleChangePassword = async () => {
    try {
      setSavingSecurity(true);
      await settingsAPI.changePassword({ currentPassword, newPassword });
      alert('Password updated');
      setCurrentPassword('');
      setNewPassword('');
    } catch (err: any) {
      alert(err.message || 'Failed to change password');
    } finally {
      setSavingSecurity(false);
    }
  };

  const handleSaveNotifications = async () => {
    try {
      setSavingPrefs(true);
      await settingsAPI.updatePreferences({
        emailNotifications,
        contentAlerts: contentModeration,
        twoFactorAuth,
      });
      alert('Notification settings saved successfully!');
    } catch (err: any) {
      alert(err.message || 'Failed to save notifications');
    } finally {
      setSavingPrefs(false);
    }
  };

  const handleSaveSecurity = async () => {
    await handleSaveNotifications();
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2 bg-gradient-to-r from-blue-900 to-orange-600 bg-clip-text text-transparent">Settings</h1>
        <p className="text-slate-600">Manage your admin account settings</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <Card className="lg:col-span-2 border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-700 to-orange-600 flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              Profile Information
            </CardTitle>
            <CardDescription>Update your personal information and email</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center gap-6 p-4 bg-gradient-to-r from-blue-100 to-orange-100 rounded-2xl">
              <Avatar className="w-20 h-20 ring-4 ring-white shadow-lg">
                <AvatarFallback className="bg-gradient-to-br from-blue-800 to-orange-600 text-white text-2xl">
                  AU
                </AvatarFallback>
              </Avatar>
              <div>
                <Button variant="outline" size="sm" className="hover:bg-orange-50 hover:text-orange-600 hover:border-orange-300">Change Photo</Button>
                <p className="text-sm text-slate-600 mt-2">JPG, PNG or GIF (max. 2MB)</p>
              </div>
            </div>

            <Separator />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Input id="role" value="Super Admin" disabled className="h-11" />
            </div>

            <Button onClick={handleSaveProfile} className="bg-gradient-to-r from-blue-800 to-orange-600 hover:from-blue-900 hover:to-orange-700 shadow-lg shadow-orange-500/30">
              <Save className="w-4 h-4 mr-2" />
              Save Profile
            </Button>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Account Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl shadow-sm">
              <p className="text-sm text-slate-600 mb-1">Account Status</p>
              <p className="text-lg text-blue-800">Active</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl shadow-sm">
              <p className="text-sm text-slate-600 mb-1">Last Login</p>
              <p className="text-lg text-emerald-700">Today, 9:42 AM</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl shadow-sm">
              <p className="text-sm text-slate-600 mb-1">Sessions</p>
              <p className="text-lg text-orange-700">3 Active</p>
            </div>
          </CardContent>
        </Card>

        {/* Password */}
        <Card className="lg:col-span-2 border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-800 to-blue-900 flex items-center justify-center">
                <Lock className="w-4 h-4 text-white" />
              </div>
              Password & Security
            </CardTitle>
            <CardDescription>Manage your password and security preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="current-password">Current Password</Label>
                <Input
                  id="current-password"
                  type="password"
                  placeholder="••••••••"
                  className="h-11"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-password">New Password</Label>
                <Input
                  id="new-password"
                  type="password"
                  placeholder="••••••••"
                  className="h-11"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>
            </div>

            <Button onClick={handleChangePassword} variant="outline" disabled={savingSecurity}>
              {savingSecurity ? 'Saving...' : 'Change Password'}
            </Button>

            <Separator />

            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-orange-50 rounded-xl">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-slate-600" />
                  <Label htmlFor="2fa">Two-Factor Authentication</Label>
                </div>
                <p className="text-sm text-slate-600">Add an extra layer of security to your account</p>
              </div>
              <Switch
                id="2fa"
                checked={twoFactorAuth}
                onCheckedChange={setTwoFactorAuth}
              />
            </div>

            <Button onClick={handleSaveSecurity} className="bg-gradient-to-r from-blue-700 to-blue-800 hover:from-blue-800 hover:to-blue-900 shadow-lg shadow-blue-500/30">
              <Save className="w-4 h-4 mr-2" />
              Save Security Settings
            </Button>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
                <Bell className="w-4 h-4 text-white" />
              </div>
              Notifications
            </CardTitle>
            <CardDescription>Configure notification preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl">
              <div className="space-y-1">
                <Label htmlFor="email-notif">Email Notifications</Label>
                <p className="text-sm text-slate-600">Receive email updates</p>
              </div>
              <Switch
                id="email-notif"
                checked={emailNotifications}
                onCheckedChange={setEmailNotifications}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
              <div className="space-y-1">
                <Label htmlFor="content-mod">Content Alerts</Label>
                <p className="text-sm text-slate-600">Flagged content notifications</p>
              </div>
              <Switch
                id="content-mod"
                checked={contentModeration}
                onCheckedChange={setContentModeration}
              />
            </div>

            <Button onClick={handleSaveNotifications} className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 shadow-lg shadow-orange-500/30">
              <Save className="w-4 h-4 mr-2" />
              Save Notifications
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}