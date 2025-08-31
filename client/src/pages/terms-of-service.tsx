import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TermsOfService() {
  return (
    <div className="min-h-screen pt-20">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Terms of Service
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

        {/* Terms Content */}
        <div className="space-y-8">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-2xl text-primary">1. Acceptance of Terms</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-invert max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                By accessing and using A1 AI ("the Service"), you accept and agree to be bound by the terms 
                and provisions of this agreement. This Service is owned and operated by A1 INC and is owned 
                by Almas Khan.
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-2xl text-primary">2. Prototype Nature</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-invert max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                A1 AI is currently a prototype system for future development. The Service is provided "as is" 
                without any warranties, express or implied. We make no guarantees about the accuracy, reliability, 
                or availability of the Service.
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-2xl text-primary">3. User Responsibilities</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-invert max-w-none">
              <ul className="text-muted-foreground space-y-2">
                <li>• You must provide accurate information when creating an account</li>
                <li>• You are responsible for maintaining the security of your account</li>
                <li>• You must not use the Service for illegal or harmful purposes</li>
                <li>• You must not attempt to reverse engineer or exploit the Service</li>
                <li>• You must respect intellectual property rights</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-2xl text-primary">4. Data and Privacy</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-invert max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                Your data is protected with end-to-end encryption. We collect minimal personal information 
                necessary for the Service to function. For detailed information about data handling, 
                please refer to our Privacy Policy.
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-2xl text-primary">5. Intellectual Property</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-invert max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                The Service and its original content, features, and functionality are owned by A1 INC and 
                Almas Khan and are protected by international copyright, trademark, patent, trade secret, 
                and other intellectual property laws.
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-2xl text-primary">6. Limitation of Liability</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-invert max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                A1 INC and Almas Khan shall not be liable for any indirect, incidental, special, 
                consequential, or punitive damages resulting from your use of the Service.
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-2xl text-primary">7. Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-invert max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                If you have any questions about these Terms of Service, please contact us at:
              </p>
              <p className="text-primary font-medium">
                <a href="mailto:help.a1inc@gmail.com" className="hover:underline">
                  help.a1inc@gmail.com
                </a>
              </p>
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