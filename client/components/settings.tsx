'use client'

import { Header } from '@/components/navigation/header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { mockUsers } from '@/lib/mock-data'
import { useAuth } from '@/lib/auth-context'
import {
  User,
  Lock,
  Bell,
  Shield,
  Plus,
  Edit2,
  Trash2,
} from 'lucide-react'
import { AddUserForm } from './add-user'
import { useState } from 'react'

const SettingsPage = () => {
  const { user } = useAuth()
  const [isAddUserOpen, setIsAddUserOpen] = useState(false)


  
  if (user?.role !== 'admin') {
    return (
      <div className="min-h-screen">
        <Header title="Settings" subtitle="Access Denied" />
        <div className="p-8">
          <Card className="p-8 text-center">
            <Shield className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground">
              You don't have permission to access this page.
            </p>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Header title="Settings" subtitle="Manage your Orbgnost workspace" />

      <div className="p-8 space-y-8">
       
        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <User className="w-6 h-6 text-primary" />
                User Management
              </h2>
              <p className="text-sm text-muted-foreground mt-1">Manage workspace users and roles</p>
            </div>
            <Button onClick={()=> setIsAddUserOpen(prev=>!prev)} className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
              <Plus className="w-4 h-4" />
              Add User
            </Button>
          </div>

          <div className="overflow-x-auto">
            <Card className="rounded-lg border border-border">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left p-4 font-semibold text-foreground">Name</th>
                    <th className="text-left p-4 font-semibold text-foreground">Email</th>
                    <th className="text-left p-4 font-semibold text-foreground">Role</th>
                    <th className="text-left p-4 font-semibold text-foreground">Joined</th>
                    <th className="text-right p-4 font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {mockUsers.map((u) => (
                    <tr
                      key={u.id}
                      className="border-b border-border hover:bg-muted/30 transition-colors"
                    >
                      <td className="p-4 font-medium text-foreground">{u.name}</td>
                      <td className="p-4 text-muted-foreground">{u.email}</td>
                      <td className="p-4">
                        <span className="text-xs font-medium px-2 py-1 bg-primary/10 text-primary rounded capitalize">
                          {u.role}
                        </span>
                      </td>
                      <td className="p-4 text-sm text-muted-foreground">
                        {new Date(u.created_at).toLocaleDateString()}
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-primary hover:bg-primary/10"
                          >
                            <Edit2 className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
        </div>

        {/* Workspace Settings */}
        <div>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <Shield className="w-6 h-6 text-primary" />
              Workspace Settings
            </h2>
            <p className="text-sm text-muted-foreground mt-1">Configure your workspace</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Workspace Name</h3>
              <Input
                value="Orbgnost Workspace"
                disabled
                className="mb-4 bg-input"
              />
              <Button variant="outline" className="text-foreground border-border hover:bg-muted">
                Update
              </Button>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Industry</h3>
              <Input
                value="Manufacturing"
                disabled
                className="mb-4 bg-input"
              />
              <Button variant="outline" className="text-foreground border-border hover:bg-muted">
                Update
              </Button>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">ISO 14001 Status</h3>
              <Input
                value="Certified"
                disabled
                className="mb-4 bg-input"
              />
              <Button variant="outline" className="text-foreground border-border hover:bg-muted">
                Update
              </Button>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Primary Contact</h3>
              <Input
                value={user?.name}
                disabled
                className="mb-4 bg-input"
              />
              <Button variant="outline" className="text-foreground border-border hover:bg-muted">
                Update
              </Button>
            </Card>
          </div>
        </div>

        {/* Security Settings */}
        <div>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <Lock className="w-6 h-6 text-primary" />
              Security
            </h2>
            <p className="text-sm text-muted-foreground mt-1">Manage security and authentication</p>
          </div>

          <Card className="p-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg border border-border">
                <div>
                  <p className="font-medium text-foreground">Two-Factor Authentication</p>
                  <p className="text-sm text-muted-foreground mt-1">Add an extra layer of security</p>
                </div>
                <Button variant="outline" className="text-foreground border-border hover:bg-muted">
                  Enable
                </Button>
              </div>

              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg border border-border">
                <div>
                  <p className="font-medium text-foreground">Change Password</p>
                  <p className="text-sm text-muted-foreground mt-1">Update your password regularly</p>
                </div>
                <Button variant="outline" className="text-foreground border-border hover:bg-muted">
                  Change
                </Button>
              </div>

              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg border border-border">
                <div>
                  <p className="font-medium text-foreground">Active Sessions</p>
                  <p className="text-sm text-muted-foreground mt-1">Manage your active sessions</p>
                </div>
                <Button variant="outline" className="text-foreground border-border hover:bg-muted">
                  View
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Notifications */}
        <div>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <Bell className="w-6 h-6 text-primary" />
              Notifications
            </h2>
            <p className="text-sm text-muted-foreground mt-1">Configure notification preferences</p>
          </div>

          <Card className="p-6">
            <div className="space-y-4">
              {[
                { label: 'Task Reminders', checked: true },
                { label: 'Incident Alerts', checked: true },
                { label: 'Training Expiry Alerts', checked: true },
                { label: 'Audit Notifications', checked: false },
                { label: 'Weekly Summary', checked: true },
              ].map(({ label, checked }) => (
                <label key={label} className="flex items-center gap-3 p-3 hover:bg-muted/50 rounded">
                  <input
                    type="checkbox"
                    defaultChecked={checked}
                    className="w-4 h-4 rounded border-border cursor-pointer accent-primary"
                  />
                  <span className="text-foreground font-medium">{label}</span>
                </label>
              ))}
            </div>
          </Card>
        </div>
      </div>
      {
        isAddUserOpen && <AddUserForm open={isAddUserOpen} onClose={()=> setIsAddUserOpen(false)} />
      }
    </div>
  )
}


export default SettingsPage