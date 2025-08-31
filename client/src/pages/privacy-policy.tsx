import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen pt-20">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Privacy Policy
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Last updated: {new Date().toLocaleDateString()}
          </p>
          <Link href="/">
            <Button variant="ghost" className="text-primary hover:text-primary/80">
              <i className="fas fa-arrow-left mr-2"></i>
              Back to Home
            </Button>
          </Link>
        </div>

        {/* Privacy Content */}
        <div className="space-y-8">
          <Card className="glass-card border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl text-primary flex items-center">
                <i className="fas fa-shield-alt mr-3"></i>
                Your Privacy is Our Priority
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                A1 AI, owned by Almas Khan and powered by A1 INC, is committed to protecting your privacy. 
                This Privacy Policy explains how we collect, use, and safeguard your information when you 
                use our prototype AI service.
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-2xl text-primary">1. Information We Collect</CardTitle>
            </CardHeader>
            <CardContent>
              <h4 className="text-lg font-semibold text-foreground mb-3">Account Information</h4>
              <ul className="text-muted-foreground space-y-2 mb-4">
                <li>• Username and password</li>
                <li>• Display name (optional)</li>
                <li>• Email address (optional)</li>
                <li>• User preferences and settings</li>
              </ul>
              
              <h4 className="text-lg font-semibold text-foreground mb-3">Chat Data</h4>
              <ul className="text-muted-foreground space-y-2">
                <li>• Conversation messages and content</li>
                <li>• Uploaded images for analysis</li>
                <li>• Chat session timestamps</li>
                <li>• AI-generated responses</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-2xl text-primary">2. End-to-End Encryption</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-primary/10 rounded-lg p-6 border border-primary/20">
                <h4 className="text-lg font-semibold text-primary mb-3">
                  <i className="fas fa-lock mr-2"></i>
                  Military-Grade Security
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  All your data is protected with industry-standard end-to-end encryption. Your conversations, 
                  personal information, and uploaded content are encrypted using advanced cryptographic protocols 
                  before being stored in our secure database.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-2xl text-primary">3. How We Use Your Information</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-muted-foreground space-y-2">
                <li>• To provide and maintain the A1 AI service</li>
                <li>• To personalize your chat experience</li>
                <li>• To improve our AI algorithms and responses</li>
                <li>• To save your conversation history for future reference</li>
                <li>• To provide customer support when requested</li>
                <li>• To ensure system security and prevent abuse</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-2xl text-primary">4. Data Sharing</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We do not sell, trade, or share your personal information with third parties, except in the 
                following limited circumstances:
              </p>
              <ul className="text-muted-foreground space-y-2">
                <li>• When required by law or legal process</li>
                <li>• To protect our rights or the safety of our users</li>
                <li>• With your explicit consent</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-2xl text-primary">5. Your Data Rights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-accent/10 rounded-lg p-6 border border-accent/20">
                <h4 className="text-lg font-semibold text-accent mb-3">
                  <i className="fas fa-user-shield mr-2"></i>
                  Complete Control Over Your Data
                </h4>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  You have complete control over your personal data:
                </p>
                <ul className="text-muted-foreground space-y-2">
                  <li>• <strong>Access:</strong> View all data we have about you</li>
                  <li>• <strong>Correction:</strong> Update or correct your information</li>
                  <li>• <strong>Deletion:</strong> Request complete removal of your data</li>
                  <li>• <strong>Portability:</strong> Export your data in a readable format</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-2xl text-primary">6. Data Removal Process</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-destructive/10 rounded-lg p-6 border border-destructive/20">
                <h4 className="text-lg font-semibold text-destructive mb-3">
                  <i className="fas fa-trash-alt mr-2"></i>
                  Quick & Easy Data Deletion
                </h4>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  To request complete removal of your data:
                </p>
                <ol className="text-muted-foreground space-y-2">
                  <li>1. Send an email to <a href="mailto:help.a1inc@gmail.com" className="text-primary hover:underline font-medium">help.a1inc@gmail.com</a></li>
                  <li>2. Include your username in the email</li>
                  <li>3. We'll confirm your identity and process the request</li>
                  <li>4. All your data will be permanently deleted within 48 hours</li>
                </ol>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-2xl text-primary">7. Prototype Disclaimer</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                A1 AI is currently a prototype system for future development. While we implement strong 
                security measures, please be aware that this is an experimental platform. We recommend 
                not sharing highly sensitive information during this prototype phase.
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-2xl text-primary">8. Contact Us</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                If you have any questions about this Privacy Policy or your data rights, please contact us:
              </p>
              <div className="mt-4 p-4 bg-primary/10 rounded-lg border border-primary/20">
                <p className="text-primary font-medium">
                  Email: <a href="mailto:help.a1inc@gmail.com" className="hover:underline">help.a1inc@gmail.com</a>
                </p>
                <p className="text-muted-foreground text-sm mt-2">
                  Owner: Almas Khan | Company: A1 INC
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 pt-8 border-t border-border">
          <p className="text-muted-foreground">
            © 2024 A1 AI Assistant. All rights reserved. Owned by Almas Khan & Powered by A1 INC.
          </p>
        </div>
      </div>
    </div>
  );
}