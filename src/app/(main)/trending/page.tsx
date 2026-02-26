import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Globe, TrendingUp, Zap } from 'lucide-react';

export default function TrendingPage() {
    const trends = [
        { title: "Deepfake Regulations Update", category: "Politics", impact: "High" },
        { title: "AI Models Surpass Turing Test", category: "Technology", impact: "Critical" },
        { title: "New Crypto Security Flaw Found", category: "Finance", impact: "Medium" },
        { title: "Creator Economy Shifts in 2024", category: "Social Media", impact: "High" },
    ];

    return (
        <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-8">
                <div className="bg-primary/10 p-3 rounded-full text-primary">
                    <Globe className="w-8 h-8" />
                </div>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Trending Hub</h1>
                    <p className="text-muted-foreground">Real-time data fetched from URLs showing genre-specific trends.</p>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {trends.map((trend, i) => (
                    <Card key={i} className="hover:shadow-md transition-shadow cursor-pointer">
                        <CardHeader className="pb-2">
                            <div className="flex justify-between items-start">
                                <span className="text-xs font-medium text-primary uppercase tracking-wider">{trend.category}</span>
                                <TrendingUp className="w-4 h-4 text-muted-foreground" />
                            </div>
                            <CardTitle className="text-lg leading-snug mt-2">{trend.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center space-x-2 text-sm text-amber-500 mt-2">
                                <Zap className="w-4 h-4" />
                                <span>{trend.impact} Impact</span>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
