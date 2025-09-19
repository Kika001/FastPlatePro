import React from "react";
import type { Notification } from "@/types/notification";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bell, AlertTriangle, Info, Clock, X } from "lucide-react";
import { format } from "date-fns";
import { ScrollArea } from "@/components/ui/scroll-area";

const severityColors: { [key: string]: string } = {
  low: "bg-blue-100 text-blue-800 border-blue-200",
  medium: "bg-yellow-100 text-yellow-800 border-yellow-200", 
  high: "bg-orange-100 text-orange-800 border-orange-200",
  critical: "bg-red-100 text-red-800 border-red-200"
};

const severityIcons: { [key: string]: React.ElementType } = {
  low: Info,
  medium: Clock,
  high: AlertTriangle,
  critical: AlertTriangle
};

interface NotificationPanelProps {
  notifications: Notification[];
  onMarkAsRead: (id: string) => void;
}

export default function NotificationPanel({ notifications, onMarkAsRead }: NotificationPanelProps) {
  const unreadNotifications = notifications.filter((n: Notification) => !n.is_read);

  return (
    <Card className="shadow-sm border border-slate-200 h-fit">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-slate-800">
          <Bell className="w-5 h-5" />
          Notifications
          {unreadNotifications.length > 0 && (
            <Badge variant="destructive" className="ml-auto">
              {unreadNotifications.length}
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-80">
          {notifications.length === 0 ? (
            <div className="text-center py-8 text-slate-500">
              <Bell className="w-8 h-8 mx-auto mb-2 text-slate-300" />
              <p className="text-sm">Aucune notification</p>
            </div>
          ) : (
            <div className="space-y-3">
              {notifications.map((notification: Notification) => {
                const SeverityIcon = severityIcons[notification.type || 'low'];

                return (
                  <div
                    key={notification.id}
                    className={`p-3 rounded-lg border transition-all ${
                      notification.is_read 
                        ? 'bg-slate-50 border-slate-200 opacity-70' 
                        : 'bg-white border-slate-300 shadow-sm'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-1 rounded ${severityColors[notification.type || 'low']}`}>
                        <SeverityIcon className="w-4 h-4" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <h4 className="font-medium text-slate-800 text-sm">
                            {notification.message}
                          </h4>
                          {!notification.is_read && (
                            <Button
                              variant="ghost"
                              size="icon"
                              className="w-6 h-6 text-slate-400 hover:text-slate-600"
                              onClick={() => onMarkAsRead(notification.id)}
                            >
                              <X className="w-3 h-3" />
                            </Button>
                          )}
                        </div>

                        <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                          {notification.message}
                        </p>

                        <div className="flex items-center justify-between mt-2">
                          <Badge
                            variant="outline" 
                            className={`text-xs ${severityColors[notification.type || 'low']}`}
                          > 
                            {notification.type}
                          </Badge>
                          <span className="text-xs text-slate-400">
                            {format(new Date(notification.created_at), "HH:mm")}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </ScrollArea>

        {unreadNotifications.length > 0 && (
          <div className="mt-3 pt-3 border-t">
            <Button 
              variant="outline" 
              size="sm" 
              className="w-full"
              onClick={() => {
                unreadNotifications.forEach((n: Notification) => onMarkAsRead(n.id));
              }}
            >
              Marquer tout comme lu
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}