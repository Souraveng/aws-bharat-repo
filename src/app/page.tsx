import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ShieldCheck, Sparkles, TrendingUp } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <header className="py-6 px-8 flex items-center justify-between border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-xl">I</span>
          </div>
          <span className="text-xl font-bold tracking-tight">Infralith</span>
        </div>
        <nav className="flex items-center space-x-6">
          <Link href="/dashboard" className="text-sm font-medium hover:text-primary transition-colors">Log In</Link>
          <Button asChild>
            <Link href="/dashboard">Get Started</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto space-y-12 py-20">
        <div className="space-y-6">
          <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            <Sparkles className="mr-2 h-4 w-4" />
            Introducing the new Misinformation Analyzer
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
            Truth. <span className="text-primary">Amplified.</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The ultimate platform for analyzing misinformation, evaluating credibility, and optimizing your content creator workflow with AI-driven insights.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-8" asChild>
              <Link href="/dashboard">Start Analyzing for Free</Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-14 px-8" asChild>
              <Link href="#features">Explore Features</Link>
            </Button>
          </div>
        </div>

        <div id="features" className="grid md:grid-cols-3 gap-8 text-left w-full pt-20">
          <div className="space-y-4 p-6 bg-card rounded-2xl border border-border/50 shadow-sm">
            <div className="w-12 h-12 bg-green-500/10 text-green-500 rounded-xl flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold">Misinformation Analyzer</h3>
            <p className="text-muted-foreground">Automatically detect bias, verify credibility, and highlight emotional manipulation in any text or media.</p>
          </div>
          <div className="space-y-4 p-6 bg-card rounded-2xl border border-border/50 shadow-sm">
            <div className="w-12 h-12 bg-indigo-500/10 text-indigo-500 rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold">Creator Optimizer</h3>
            <p className="text-muted-foreground">Generate scripts, evaluate thumbnail effectiveness, and discover the best timing for your posts.</p>
          </div>
          <div className="space-y-4 p-6 bg-card rounded-2xl border border-border/50 shadow-sm">
            <div className="w-12 h-12 bg-amber-500/10 text-amber-500 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold">Trending Hub</h3>
            <p className="text-muted-foreground">Stay ahead of the curve with real-time genre-specific trends pulled dynamically from top sources.</p>
          </div>
        </div>
      </main>
    </div>
  );
}