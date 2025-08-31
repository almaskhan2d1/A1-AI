import { useEffect, useState } from "react";
import { Link } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { apiRequest } from "@/lib/queryClient";
import a1Logo from "@/assets/a1-logo.png";

export default function Landing() {
  const { user } = useAuth();
  const [headline, setHeadline] = useState("Transform Ideas into Intelligent Insights");

  useEffect(() => {
    // Generate dynamic headline on page load
    const generateHeadline = async () => {
      try {
        const response = await apiRequest("GET", "/api/ai/headline");
        const data = await response.json();
        if (data.success) {
          setHeadline(data.headline);
        }
      } catch (error) {
        console.error("Failed to generate headline:", error);
      }
    };

    generateHeadline();
  }, []);

  if (user) {
    // Redirect authenticated users to dashboard
    window.location.href = "/dashboard";
    return null;
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative pt-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            {/* AI-Generated Dynamic Headline */}
            <div className="mb-8 animate-fade-in">
              <span className="inline-flex items-center px-6 py-3 rounded-full glass-card text-sm font-semibold text-primary mb-6 border border-primary/20 hover:border-primary/40 transition-all duration-300 hover:scale-105">
                <i className="fas fa-sparkles mr-2 animate-pulse"></i>
                ✨ AI-Powered Intelligence
              </span>
            </div>
            
            <h1 className="headline-text text-5xl md:text-7xl lg:text-8xl mb-10">
              <span className="block text-gradient-primary text-shadow-glow mb-3 animate-fade-in">
                {headline || "Transform Ideas into Intelligent Insights"}
              </span>
              <span className="block text-white font-bold text-shadow-xl animate-fade-in" style={{ animationDelay: '0.2s' }}>
                with A1 AI
              </span>
            </h1>
            
            <p className="subheading-text text-xl md:text-2xl lg:text-3xl text-gray-100 mb-14 max-w-4xl mx-auto animate-fade-in" style={{ animationDelay: '0.4s' }}>
              Experience the future of AI interaction with advanced text generation and image analysis. 
              <span className="text-gradient-accent font-bold">Powered by A1 INC</span> for lightning-fast, accurate responses.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <Link href="/register">
                <Button className="btn-primary px-10 py-5 rounded-2xl text-lg font-bold shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 group" data-testid="button-start-chatting">
                  <i className="fas fa-rocket mr-3 group-hover:rotate-12 transition-transform"></i>
                  Start Chatting Free
                </Button>
              </Link>
              <Button 
                variant="ghost" 
                className="glass-card px-10 py-5 rounded-2xl text-lg font-semibold text-foreground hover:text-primary transition-all duration-300 hover:scale-105 border border-border hover:border-primary/30"
                onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
                data-testid="button-watch-demo"
              >
                <i className="fas fa-play mr-3"></i>
                Watch Demo
              </Button>
            </div>
            
            {/* Hero Image/Visual */}
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=800" 
                alt="Futuristic AI interface with holographic displays" 
                className="rounded-3xl shadow-2xl mx-auto glass-card p-1 max-w-4xl w-full"
              />
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary rounded-full animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-accent rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-4 py-2 rounded-full glass-card text-sm font-medium text-primary mb-6 animate-fade-in">
              <i className="fas fa-star mr-2 animate-bounce-subtle"></i>
              Features & Capabilities
            </div>
            <h2 className="headline-text text-5xl md:text-6xl lg:text-7xl mb-10 text-gradient-primary text-shadow-glow">
              Powerful AI Capabilities
            </h2>
            <p className="subheading-text text-xl md:text-2xl lg:text-3xl text-gray-100 max-w-4xl mx-auto">
              Advanced features that make complex tasks simple and intuitive
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Text Generation Feature */}
            <Card className="feature-card glass-card p-10 rounded-3xl transition-all duration-500 hover:scale-105 hover:rotate-1 group border border-border/20 hover:border-primary/30">
              <CardContent className="p-0">
                <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-primary via-accent to-primary flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-pen-fancy text-2xl text-primary-foreground"></i>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-6 text-white text-shadow">Smart Text Generation</h3>
                <p className="body-text text-gray-200 mb-8 text-lg">
                  Generate high-quality content, from creative writing to technical documentation, 
                  powered by advanced language understanding.
                </p>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-center"><i className="fas fa-check text-primary mr-3 text-lg"></i>Creative Writing</li>
                  <li className="flex items-center"><i className="fas fa-check text-primary mr-3 text-lg"></i>Code Generation</li>
                  <li className="flex items-center"><i className="fas fa-check text-primary mr-3 text-lg"></i>Technical Documentation</li>
                </ul>
              </CardContent>
            </Card>
            
            {/* Image Analysis Feature */}
            <Card className="feature-card glass-card p-10 rounded-3xl transition-all duration-500 hover:scale-105 hover:-rotate-1 group border border-border/20 hover:border-primary/30">
              <CardContent className="p-0">
                <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-primary via-accent to-primary flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-image text-2xl text-primary-foreground"></i>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-6 text-white text-shadow">Image Analysis</h3>
                <p className="body-text text-gray-200 mb-8 text-lg">
                  Upload any image and get detailed analysis, descriptions, and insights 
                  with advanced computer vision capabilities.
                </p>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-center"><i className="fas fa-check text-primary mr-3 text-lg"></i>Object Detection</li>
                  <li className="flex items-center"><i className="fas fa-check text-primary mr-3 text-lg"></i>Scene Description</li>
                  <li className="flex items-center"><i className="fas fa-check text-primary mr-3 text-lg"></i>Text Extraction</li>
                </ul>
              </CardContent>
            </Card>
            
            {/* Secure & Private Feature */}
            <Card className="feature-card glass-card p-10 rounded-3xl transition-all duration-500 hover:scale-105 hover:rotate-1 group border border-border/20 hover:border-primary/30">
              <CardContent className="p-0">
                <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-primary via-accent to-primary flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-shield-alt text-2xl text-primary-foreground"></i>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-6 text-white text-shadow">Secure & Private</h3>
                <p className="body-text text-gray-200 mb-8 text-lg">
                  Your conversations and data are protected with enterprise-grade security. 
                  Local file storage ensures complete privacy control.
                </p>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-center"><i className="fas fa-check text-primary mr-3 text-lg"></i>Local Storage</li>
                  <li className="flex items-center"><i className="fas fa-check text-primary mr-3 text-lg"></i>API Key Protection</li>
                  <li className="flex items-center"><i className="fas fa-check text-primary mr-3 text-lg"></i>Session Management</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="headline-text text-4xl md:text-5xl lg:text-6xl mb-8 text-gradient-primary text-shadow-glow">
              How It Works
            </h2>
            <p className="subheading-text text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto">
              Three simple steps to unlock the power of AI assistance
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Step 1 */}
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-3xl font-bold text-primary-foreground">1</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-6 text-white text-shadow">Register & Login</h3>
              <p className="body-text text-gray-200 text-lg">
                Create your account in seconds with our streamlined registration process. 
                No email verification required.
              </p>
            </div>
            
            {/* Step 2 */}
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-3xl font-bold text-primary-foreground">2</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-6 text-white text-shadow">Chat or Upload</h3>
              <p className="body-text text-gray-200 text-lg">
                Start a conversation with text or upload images for analysis. 
                Our AI understands context and provides intelligent responses.
              </p>
            </div>
            
            {/* Step 3 */}
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-3xl font-bold text-primary-foreground">3</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-6 text-white text-shadow">Get Insights</h3>
              <p className="body-text text-gray-200 text-lg">
                Receive detailed, accurate responses and analysis. 
                All conversations are saved securely for future reference.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="headline-text text-4xl md:text-5xl lg:text-6xl mb-8 text-gradient-primary text-shadow-glow">
              Try It Live
            </h2>
            <p className="subheading-text text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto">
              Experience the power of A1 AI with our interactive demo
            </p>
          </div>
          
          {/* Chat Interface Demo */}
          <div className="max-w-4xl mx-auto glass-card rounded-3xl p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <span className="text-sm text-muted-foreground">AI Chat Interface</span>
            </div>
            
            {/* Demo Chat Messages */}
            <div className="space-y-4 mb-6 h-96 overflow-y-auto">
              {/* User Message */}
              <div className="chat-message flex justify-end">
                <div className="bg-primary text-primary-foreground rounded-2xl rounded-br-md px-4 py-3 max-w-xs">
                  <p>Can you analyze this image for me?</p>
                  <span className="text-xs opacity-70">2:34 PM</span>
                </div>
              </div>
              
              {/* AI Response */}
              <div className="chat-message flex justify-start">
                <div className="flex items-start space-x-3 max-w-lg">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                    <img src={a1Logo} alt="A1 AI" className="w-5 h-5 object-contain" />
                  </div>
                  <div className="bg-card rounded-2xl rounded-bl-md px-4 py-3">
                    <p className="text-card-foreground">
                      I'd be happy to analyze your image! Please upload the image you'd like me to examine, 
                      and I'll provide a detailed description of its contents, context, and any notable features.
                    </p>
                    <span className="text-xs text-muted-foreground">2:35 PM</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Demo CTA */}
            <div className="text-center">
              <p className="text-muted-foreground mb-4">Ready to start your own conversation?</p>
              <Link href="/register">
                <Button className="btn-primary px-8 py-3 rounded-xl" data-testid="button-start-demo">
                  <i className="fas fa-comments mr-2"></i>
                  Start Chatting Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Important Notice Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <Card className="glass-card border-2 border-primary/20 p-8 mb-16">
            <div className="text-center mb-6">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <i className="fas fa-info-circle text-2xl text-primary-foreground"></i>
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2">Important Notice</h3>
            </div>
            
            <div className="max-w-4xl mx-auto space-y-6 text-center">
              <div className="bg-primary/10 rounded-xl p-6 border border-primary/20">
                <h4 className="text-lg font-semibold text-primary mb-3">
                  <i className="fas fa-flask mr-2"></i>
                  Prototype Technology
                </h4>
                <p className="text-muted-foreground">
                  A1 AI is currently a prototype for future development. While we strive for excellence, 
                  this is an experimental platform designed to showcase advanced AI capabilities.
                </p>
              </div>
              
              <div className="bg-accent/10 rounded-xl p-6 border border-accent/20">
                <h4 className="text-lg font-semibold text-accent mb-3">
                  <i className="fas fa-shield-alt mr-2"></i>
                  End-to-End Encryption
                </h4>
                <p className="text-muted-foreground">
                  Your data is protected with industry-standard end-to-end encryption. All conversations 
                  and personal information are secured using advanced cryptographic protocols.
                </p>
              </div>
              
              <div className="bg-destructive/10 rounded-xl p-6 border border-destructive/20">
                <h4 className="text-lg font-semibold text-destructive mb-3">
                  <i className="fas fa-trash-alt mr-2"></i>
                  Data Removal Rights
                </h4>
                <p className="text-muted-foreground">
                  You have complete control over your data. To request data removal, send an email to 
                  <a href="mailto:help.a1inc@gmail.com" className="text-primary hover:underline font-medium ml-1">
                    help.a1inc@gmail.com
                  </a>
                  and we'll permanently delete your information within 48 hours.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center glass-card p-8 rounded-2xl">
              <div className="text-4xl font-bold text-primary mb-2">10K+</div>
              <div className="text-muted-foreground">Active Users</div>
            </div>
            <div className="text-center glass-card p-8 rounded-2xl">
              <div className="text-4xl font-bold text-primary mb-2">50K+</div>
              <div className="text-muted-foreground">Conversations</div>
            </div>
            <div className="text-center glass-card p-8 rounded-2xl">
              <div className="text-4xl font-bold text-primary mb-2">25K+</div>
              <div className="text-muted-foreground">Images Analyzed</div>
            </div>
            <div className="text-center glass-card p-8 rounded-2xl">
              <div className="text-4xl font-bold text-primary mb-2">99.9%</div>
              <div className="text-muted-foreground">Uptime</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="glass-card rounded-3xl p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <img 
                src="https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600" 
                alt="Futuristic digital interface with circuit patterns" 
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="relative z-10">
              <h2 className="headline-text text-4xl md:text-5xl lg:text-6xl mb-8 text-gradient-primary text-shadow-glow">
                Ready to Get Started?
              </h2>
              <p className="subheading-text text-xl md:text-2xl text-gray-100 mb-10 max-w-3xl mx-auto">
                Join thousands of users who are already experiencing the future of AI interaction
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/register">
                  <Button className="btn-primary px-8 py-4 rounded-xl text-lg font-semibold" data-testid="button-create-account">
                    <i className="fas fa-user-plus mr-2"></i>
                    Create Account
                  </Button>
                </Link>
                <Link href="/login">
                  <Button 
                    variant="ghost" 
                    className="glass-card px-8 py-4 rounded-xl text-lg font-semibold text-foreground hover:text-primary transition-colors"
                    data-testid="button-sign-in"
                  >
                    <i className="fas fa-sign-in-alt mr-2"></i>
                    Sign In
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <img src={a1Logo} alt="A1 AI" className="w-8 h-8 object-contain" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">A1 AI</h3>
                  <p className="text-sm text-muted-foreground">Powered by A1 INC</p>
                </div>
              </div>
              <p className="text-muted-foreground max-w-md mb-4">
                Empowering creativity and productivity through advanced AI technology. 
                Experience the future of intelligent assistance today.
              </p>
              <p className="text-xs text-muted-foreground">
                This is a prototype AI system with end-to-end encryption. 
                Contact <a href="mailto:help.a1inc@gmail.com" className="text-primary hover:underline">help.a1inc@gmail.com</a> for data removal.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-foreground mb-4">Product</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#features" className="hover:text-primary transition-colors">Features</a></li>
                <li><a href="#how-it-works" className="hover:text-primary transition-colors">How it Works</a></li>
                <li><a href="#demo" className="hover:text-primary transition-colors">Demo</a></li>
                <li><a href="/register" className="hover:text-primary transition-colors">Get Started</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-foreground mb-4">Support</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="mailto:help.a1inc@gmail.com" className="hover:text-primary transition-colors">Help Center</a></li>
                <li><a href="mailto:help.a1inc@gmail.com" className="hover:text-primary transition-colors">Contact Us</a></li>
                <li><Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms-of-service" className="hover:text-primary transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 mt-8 text-center">
            <p className="text-muted-foreground">
              © 2024 A1 AI Assistant. All rights reserved. Owned by Almas Khan & Powered by A1 INC.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
