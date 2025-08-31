import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { apiRequest } from "@/lib/queryClient";

interface UserStats {
  totalChats: number;
  totalMessages: number;
  imagesAnalyzed: number;
}

interface ChatSession {
  id: string;
  sessionId: string;
  createdAt: string;
}

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const { user, isLoading: authLoading } = useAuth();

  const { data: stats } = useQuery<{ success: boolean; stats: UserStats }>({
    queryKey: ["/api/user/stats", user?.id],
    enabled: !!user?.id,
  });

  const { data: sessions } = useQuery<{ success: boolean; sessions: ChatSession[] }>({
    queryKey: ["/api/chat/sessions", user?.id],
    enabled: !!user?.id,
  });

  useEffect(() => {
    if (!authLoading && !user) {
      setLocation("/login");
    }
  }, [user, authLoading, setLocation]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <i className="fas fa-spinner fa-spin text-4xl text-primary mb-4"></i>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const userStats = stats?.stats || { totalChats: 0, totalMessages: 0, imagesAnalyzed: 0 };
  const recentSessions = sessions?.sessions?.slice(0, 5) || [];

  const startNewChat = async () => {
    try {
      const sessionId = Date.now().toString();
      await apiRequest("POST", "/api/chat/session", {
        userId: user.id,
        sessionId: sessionId,
      });
      setLocation(`/chat?session=${sessionId}`);
    } catch (error) {
      console.error("Failed to start new chat:", error);
    }
  };

  return (
    <div className="min-h-screen pt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-12">
          <div className="animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
              Welcome back, <span className="text-primary">{user.username}</span>!
            </h1>
            <p className="text-xl text-muted-foreground">Continue your AI conversations</p>
          </div>
          <Button onClick={startNewChat} className="btn-primary px-8 py-4 rounded-2xl text-lg font-bold shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 group" data-testid="button-new-chat">
            <i className="fas fa-plus mr-3 group-hover:rotate-90 transition-transform"></i>
            New Chat
          </Button>
        </div>
        
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <Card className="glass-card border border-border/20 hover:border-primary/30 transition-all duration-300 hover:scale-105 group">
            <CardContent className="p-8">
              <div className="flex items-center space-x-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary via-accent to-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-comments text-2xl text-primary-foreground"></i>
                </div>
                <div>
                  <div className="text-3xl font-bold text-foreground mb-1" data-testid="stat-total-chats">
                    {userStats.totalChats}
                  </div>
                  <div className="text-muted-foreground font-medium">Total Chats</div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-card border border-border/20 hover:border-primary/30 transition-all duration-300 hover:scale-105 group">
            <CardContent className="p-8">
              <div className="flex items-center space-x-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary via-accent to-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-message text-2xl text-primary-foreground"></i>
                </div>
                <div>
                  <div className="text-3xl font-bold text-foreground mb-1" data-testid="stat-total-messages">
                    {userStats.totalMessages}
                  </div>
                  <div className="text-muted-foreground font-medium">Messages Sent</div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-card border border-border/20 hover:border-primary/30 transition-all duration-300 hover:scale-105 group">
            <CardContent className="p-8">
              <div className="flex items-center space-x-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary via-accent to-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-image text-2xl text-primary-foreground"></i>
                </div>
                <div>
                  <div className="text-3xl font-bold text-foreground mb-1" data-testid="stat-images-analyzed">
                    {userStats.imagesAnalyzed}
                  </div>
                  <div className="text-muted-foreground font-medium">Images Analyzed</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Recent Chat Sessions */}
        <Card className="glass-card border border-border/20">
          <CardHeader className="pb-6">
            <CardTitle className="text-3xl font-bold text-foreground flex items-center">
              <i className="fas fa-history mr-3 text-primary"></i>
              Recent Sessions
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recentSessions.length > 0 ? (
              <div className="space-y-4">
                {recentSessions.map((session) => (
                  <Link
                    key={session.id}
                    href={`/chat?session=${session.sessionId}`}
                    className="block"
                  >
                    <div className="flex items-center justify-between p-6 bg-secondary/50 rounded-2xl hover:bg-secondary/70 transition-all duration-300 cursor-pointer hover:scale-[1.02] border border-border/20 hover:border-primary/30">
                      <div className="flex items-center space-x-6">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary via-accent to-primary flex items-center justify-center">
                          <i className="fas fa-robot text-xl text-primary-foreground"></i>
                        </div>
                        <div>
                          <div className="font-bold text-lg text-foreground">Chat Session</div>
                          <div className="text-muted-foreground font-medium">
                            {new Date(session.createdAt).toLocaleDateString()} at{" "}
                            {new Date(session.createdAt).toLocaleTimeString()}
                          </div>
                        </div>
                      </div>
                      <i className="fas fa-chevron-right text-muted-foreground text-lg"></i>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <i className="fas fa-comments text-6xl text-muted-foreground mb-6 animate-bounce-subtle"></i>
                <p className="text-xl text-muted-foreground mb-4 font-medium">No chat sessions yet</p>
                <p className="text-muted-foreground">Start your first conversation with our AI assistant!</p>
              </div>
            )}
            
            <Button 
              onClick={startNewChat}
              className="btn-primary w-full mt-6 py-4 rounded-xl text-lg font-semibold"
              data-testid="button-start-new-chat"
            >
              <i className="fas fa-plus mr-2"></i>
              Start New Chat
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
