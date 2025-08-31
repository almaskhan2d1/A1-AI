import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { apiRequest } from "@/lib/queryClient";
import { useAuth } from "@/hooks/use-auth";
import a1Logo from "@/assets/a1-logo.png";

interface ChatSession {
  id: string;
  sessionId: string;
  title: string;
  summary: string | null;
  lastMessageAt: string;
  createdAt: string;
}

interface ChatHistorySidebarProps {
  currentSessionId?: string;
  onNewChat: () => void;
}

export function ChatHistorySidebar({ currentSessionId, onNewChat }: ChatHistorySidebarProps) {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();

  // Get user's chat sessions
  const { data: sessionsData } = useQuery<{ success: boolean; sessions: ChatSession[] }>({
    queryKey: ["/api/chat/sessions", user?.id],
    enabled: !!user?.id,
  });

  const sessions = sessionsData?.sessions || [];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return "Today";
    if (diffDays === 2) return "Yesterday";
    if (diffDays <= 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  const truncateTitle = (title: string, maxLength: number = 30) => {
    return title.length > maxLength ? title.substring(0, maxLength) + "..." : title;
  };

  return (
    <div className="w-80 h-full bg-card border-r border-border flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center space-x-3 mb-4">
          <img src={a1Logo} alt="A1 AI" className="w-8 h-8 object-contain" />
          <div>
            <h2 className="text-lg font-bold text-foreground">A1 AI</h2>
            <p className="text-xs text-muted-foreground">Chat History</p>
          </div>
        </div>
        
        <Button 
          onClick={onNewChat}
          className="w-full btn-primary" 
          data-testid="button-new-chat"
        >
          <i className="fas fa-plus mr-2"></i>
          New Conversation
        </Button>
      </div>

      {/* Chat Sessions List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {sessions.length === 0 ? (
          <div className="text-center py-8">
            <i className="fas fa-comments text-4xl text-muted-foreground mb-4"></i>
            <p className="text-muted-foreground">No conversations yet</p>
            <p className="text-sm text-muted-foreground">Start a new chat to begin!</p>
          </div>
        ) : (
          sessions.map((session) => (
            <Card 
              key={session.sessionId}
              className={`
                cursor-pointer transition-all duration-200 hover:bg-accent/50
                ${currentSessionId === session.sessionId ? 'bg-primary/10 border-primary/30' : 'bg-transparent'}
              `}
              onClick={() => setLocation(`/chat?session=${session.sessionId}`)}
              data-testid={`chat-session-${session.sessionId}`}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-sm font-medium text-foreground leading-tight">
                    {truncateTitle(session.title || "New Conversation")}
                  </h3>
                  <span className="text-xs text-muted-foreground ml-2 flex-shrink-0">
                    {formatDate(session.lastMessageAt)}
                  </span>
                </div>
                
                {session.summary && (
                  <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                    {session.summary}
                  </p>
                )}
                
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                    <i className="fas fa-clock"></i>
                    <span>{formatDate(session.createdAt)}</span>
                  </div>
                  
                  {currentSessionId === session.sessionId && (
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <div className="text-center">
          <p className="text-xs text-muted-foreground mb-2">
            Powered by A1 INC
          </p>
          <p className="text-xs text-muted-foreground">
            Owned by Almas Khan
          </p>
        </div>
      </div>
    </div>
  );
}