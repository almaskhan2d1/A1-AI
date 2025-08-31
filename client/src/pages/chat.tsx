import { useEffect, useState, useRef } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { ChatHistorySidebar } from "@/components/chat-history-sidebar";
import a1Logo from "@/assets/a1-logo.png";

interface ChatMessage {
  id: string;
  role: "user" | "ai";
  content: string;
  imageData?: string;
  createdAt: string;
}

export default function Chat() {
  const [, setLocation] = useLocation();
  const { user, isLoading: authLoading } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [sessionId, setSessionId] = useState<string>("");
  const [message, setMessage] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Get session ID from URL or create new one
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const sessionParam = urlParams.get("session");
    
    if (sessionParam) {
      setSessionId(sessionParam);
    } else {
      const newSessionId = Date.now().toString();
      setSessionId(newSessionId);
      window.history.replaceState({}, "", `/chat?session=${newSessionId}`);
    }
  }, []);

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      setLocation("/login");
    }
  }, [user, authLoading, setLocation]);

  // Create session if needed
  const createSessionMutation = useMutation({
    mutationFn: async (sessionId: string) => {
      return apiRequest("POST", "/api/chat/session", {
        userId: user?.id,
        sessionId: sessionId,
      });
    },
  });

  useEffect(() => {
    if (sessionId && user && !createSessionMutation.isSuccess) {
      createSessionMutation.mutate(sessionId);
    }
  }, [sessionId, user]);

  // Get chat messages
  const { data: messagesData } = useQuery<{ success: boolean; messages: ChatMessage[] }>({
    queryKey: ["/api/chat/messages", sessionId],
    enabled: !!sessionId,
    refetchInterval: false,
  });

  const messages = messagesData?.messages || [];

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async ({ content, imageData }: { content: string; imageData?: string }) => {
      // Save user message
      await apiRequest("POST", "/api/chat/message", {
        sessionId,
        role: "user",
        content,
        imageData,
      });

      // Get AI response
      if (imageData) {
        // Convert base64 to blob for image analysis
        const base64Data = imageData.split(',')[1];
        const byteCharacters = atob(base64Data);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], { type: 'image/png' });

        const formData = new FormData();
        formData.append('image', blob);
        formData.append('prompt', content || 'Analyze this image in detail.');

        const response = await fetch("/api/ai/image", {
          method: "POST",
          body: formData,
        });
        
        const data = await response.json();
        if (!response.ok) throw new Error(data.error);
        
        return data.response;
      } else {
        const response = await apiRequest("POST", "/api/ai/text", { prompt: content });
        const data = await response.json();
        return data.response;
      }
    },
    onSuccess: async (aiResponse) => {
      // Save AI response
      await apiRequest("POST", "/api/chat/message", {
        sessionId,
        role: "ai",
        content: aiResponse,
      });

      // Refresh messages
      queryClient.invalidateQueries({ queryKey: ["/api/chat/messages", sessionId] });
      setIsTyping(false);
    },
    onError: (error) => {
      console.error("Failed to send message:", error);
      toast({ title: "Error", description: "Failed to send message", variant: "destructive" });
      setIsTyping(false);
    },
  });

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSendMessage = async () => {
    if (!message.trim() && !selectedFile) return;

    setIsTyping(true);
    
    let imageData: string | undefined;
    if (selectedFile) {
      const reader = new FileReader();
      imageData = await new Promise((resolve) => {
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(selectedFile);
      });
    }

    sendMessageMutation.mutate({ 
      content: message.trim() || (selectedFile ? "Analyze this image" : ""),
      imageData 
    });
    
    setMessage("");
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      setSelectedFile(file);
    } else {
      toast({ title: "Error", description: "Please select an image file", variant: "destructive" });
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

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

  const handleNewChat = async () => {
    try {
      const newSessionId = Date.now().toString();
      await apiRequest("POST", "/api/chat/session", {
        userId: user.id,
        sessionId: newSessionId,
      });
      setSessionId(newSessionId);
      window.history.pushState({}, "", `/chat?session=${newSessionId}`);
      // Invalidate sessions cache to update sidebar
      queryClient.invalidateQueries({ queryKey: ["/api/chat/sessions", user.id] });
    } catch (error) {
      console.error("Failed to start new chat:", error);
      toast({
        title: "Error",
        description: "Failed to start new conversation",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen pt-20 flex">
      {/* Chat History Sidebar */}
      <ChatHistorySidebar currentSessionId={sessionId} onNewChat={handleNewChat} />
      
      {/* Main Chat Interface */}
      <div className="flex-1 max-w-4xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">A1 AI Chat</h1>
            <p className="text-muted-foreground">Powered by A1 INC</p>
          </div>
          <Button 
            onClick={() => setLocation("/dashboard")}
            variant="ghost"
            className="text-muted-foreground hover:text-foreground"
            data-testid="button-back-dashboard"
          >
            <i className="fas fa-arrow-left mr-2"></i>
            Back to Dashboard
          </Button>
        </div>

        {/* Chat Interface */}
        <Card className="glass-card h-[600px] flex flex-col">
          <CardContent className="flex-1 p-6 overflow-hidden">
            {/* Chat Messages */}
            <div className="h-full flex flex-col">
              <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                {messages.length === 0 ? (
                  <div className="text-center py-8">
                    <i className="fas fa-comments text-4xl text-muted-foreground mb-4"></i>
                    <p className="text-muted-foreground mb-2">Start a conversation</p>
                    <p className="text-sm text-muted-foreground">
                      Ask me anything or upload an image for analysis!
                    </p>
                  </div>
                ) : (
                  messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`chat-message ${msg.role} flex ${msg.role === "user" ? "justify-end" : "justify-start"} mb-6`}
                    >
                      {msg.role === "ai" && (
                        <div className="flex items-start space-x-4 max-w-4xl group">
                          <div className="ai-avatar w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                            <img src={a1Logo} alt="A1 AI" className="w-6 h-6 object-contain relative z-10" />
                          </div>
                          <div className="message-bubble ai rounded-2xl rounded-bl-md px-6 py-4 max-w-2xl">
                            <p className="text-card-foreground whitespace-pre-wrap leading-relaxed font-medium">{msg.content}</p>
                            <div className="flex items-center justify-between mt-3 pt-2 border-t border-border/20">
                              <span className="text-xs text-muted-foreground font-medium">
                                <i className="fas fa-robot mr-1.5 text-primary/70"></i>
                                A1 AI Assistant
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {new Date(msg.createdAt).toLocaleTimeString()}
                              </span>
                            </div>
                          </div>
                        </div>
                      )}

                      {msg.role === "user" && (
                        <div className="max-w-lg group">
                          {msg.imageData && (
                            <div className="message-bubble user rounded-2xl rounded-br-md px-4 py-3 mb-3">
                              <img
                                src={msg.imageData}
                                alt="User uploaded image"
                                className="rounded-xl w-full h-auto shadow-lg"
                              />
                            </div>
                          )}
                          <div className="flex items-start space-x-3 justify-end">
                            <div className="message-bubble user rounded-2xl rounded-br-md px-6 py-4">
                              <p className="text-primary-foreground whitespace-pre-wrap leading-relaxed font-medium">{msg.content}</p>
                              <div className="flex items-center justify-between mt-3 pt-2 border-t border-primary-foreground/20">
                                <span className="text-xs text-primary-foreground/70 font-medium">
                                  <i className="fas fa-user mr-1.5"></i>
                                  You
                                </span>
                                <span className="text-xs text-primary-foreground/70">
                                  {new Date(msg.createdAt).toLocaleTimeString()}
                                </span>
                              </div>
                            </div>
                            <div className="user-avatar w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                              <i className="fas fa-user text-sm text-muted-foreground"></i>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))
                )}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex justify-start mb-6 group">
                    <div className="flex items-start space-x-4">
                      <div className="ai-avatar w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
                        <i className="fas fa-brain text-sm text-primary-foreground relative z-10"></i>
                      </div>
                      <div className="message-bubble ai rounded-2xl rounded-bl-md px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <div className="typing-indicator">
                            <div className="typing-dot"></div>
                            <div className="typing-dot"></div>
                            <div className="typing-dot"></div>
                          </div>
                          <span className="text-sm text-muted-foreground ml-2 animate-pulse">AI is thinking...</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Chat Input */}
              <div className="chat-input-container border-t border-border/30 pt-6 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 rounded-2xl blur-xl"></div>
                
                {selectedFile && (
                  <div className="mb-4 p-4 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl border border-primary/20 flex items-center justify-between backdrop-blur-sm">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                        <i className="fas fa-image text-primary-foreground text-sm"></i>
                      </div>
                      <span className="text-sm text-foreground font-medium">{selectedFile.name}</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setSelectedFile(null);
                        if (fileInputRef.current) fileInputRef.current.value = "";
                      }}
                      className="hover:bg-destructive/20 hover:text-destructive transition-colors rounded-xl"
                      data-testid="button-remove-file"
                    >
                      <i className="fas fa-times"></i>
                    </Button>
                  </div>
                )}

                <div className="enhanced-chat-input flex items-end space-x-4 relative z-10">
                  <div className="flex-1 relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/15 to-primary/20 rounded-2xl blur-sm opacity-50"></div>
                    <Textarea
                      placeholder="Type your message or upload an image..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="enhanced-textarea relative z-10 bg-gradient-to-br from-input/90 to-card/90 border-2 border-border/40 text-foreground placeholder-muted-foreground/80 resize-none min-h-[64px] max-h-[120px] rounded-2xl px-6 py-4 text-base font-medium backdrop-blur-md transition-all duration-300 focus:border-primary/60 focus:bg-input/95 focus:shadow-lg focus:shadow-primary/10"
                      data-testid="input-message"
                    />
                    
                    {/* Input Glow Effect */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 opacity-0 transition-opacity duration-300 pointer-events-none focus-within:opacity-100"></div>
                  </div>
                  
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                  
                  <Button
                    variant="ghost"
                    className="enhanced-upload-btn w-14 h-14 rounded-2xl border-2 border-dashed border-border/60 hover:border-primary/80 transition-all duration-300 bg-gradient-to-br from-secondary/80 to-muted/80 backdrop-blur-md hover:bg-gradient-to-br hover:from-primary/20 hover:to-accent/20 hover:scale-105 hover:shadow-lg hover:shadow-primary/20 group"
                    onClick={() => fileInputRef.current?.click()}
                    data-testid="button-upload-image"
                  >
                    <i className="fas fa-paperclip text-muted-foreground group-hover:text-primary transition-colors duration-300 text-lg"></i>
                  </Button>
                  
                  <Button
                    onClick={handleSendMessage}
                    disabled={(!message.trim() && !selectedFile) || sendMessageMutation.isPending}
                    className="enhanced-send-btn btn-primary w-14 h-14 rounded-2xl relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transition-all duration-300"
                    data-testid="button-send-message"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                    {sendMessageMutation.isPending ? (
                      <i className="fas fa-spinner fa-spin text-lg relative z-10"></i>
                    ) : (
                      <i className="fas fa-paper-plane text-lg relative z-10 group-hover:rotate-12 transition-transform duration-300"></i>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
