import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { TrendingUp, Bell, Activity, Users } from 'lucide-react';

export default function DashboardPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-muted-foreground">Welcome back. Here is what's happening today.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Trending Topics</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+24%</div>
                        <p className="text-xs text-muted-foreground">Tech & AI news spiked</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Credibility Insights</CardTitle>
                        <Activity className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">142</div>
                        <p className="text-xs text-muted-foreground">Articles analyzed this week</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <Card className="h-full">
                    <CardHeader>
                        <CardTitle>Trending Block</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {['AI Regulation updates', 'New GPU announcements', 'Web3 security flaws'].map((trend, i) => (
                                <div key={i} className="flex items-center space-x-4 bg-muted/50 p-3 rounded-md">
                                    <div className="text-lg font-bold text-primary">#{i + 1}</div>
                                    <div className="font-medium">{trend}</div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card className="h-full">
                    <CardHeader>
                        <CardTitle>Post Alarm / Notifier</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col items-center justify-center p-6 text-center space-y-4">
                            <div className="p-4 bg-primary/10 text-primary rounded-full">
                                <Bell className="w-8 h-8" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg">Optimal Posting Time</h3>
                                <p className="text-muted-foreground">Your audience is most active in 2 hours.</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
