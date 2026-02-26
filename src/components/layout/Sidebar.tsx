"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Newspaper, PenTool, TrendingUp, Settings, LogOut, User, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

import { signOut } from 'next-auth/react';

const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'News Analyser', href: '/analyzer', icon: Newspaper },
    { name: 'Content Creator', href: '/creator', icon: PenTool },
    { name: 'Trending Hub', href: '/trending', icon: TrendingUp },
    { name: 'Community', href: '/community', icon: Users },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="flex flex-col w-64 h-screen bg-card border-r border-border text-card-foreground shadow-sm">
            <div className="p-6 flex items-center space-x-3 border-b border-border/50">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                    <span className="text-primary-foreground font-bold text-xl">I</span>
                </div>
                <span className="text-xl font-bold tracking-tight">Infralith</span>
            </div>

            <div className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 px-2">Menu</div>
                {navItems.map((item) => {
                    const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center space-x-3 px-3 py-2.5 rounded-md transition-colors",
                                "hover:bg-accent hover:text-accent-foreground",
                                isActive ? "bg-accent text-accent-foreground font-medium" : "text-muted-foreground"
                            )}
                        >
                            <item.icon className="w-5 h-5" />
                            <span>{item.name}</span>
                        </Link>
                    );
                })}
            </div>

            <div className="p-4 border-t border-border/50 space-y-2">
                <Link href="/profile">
                    <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-foreground">
                        <User className="w-5 h-5 mr-3" />
                        Profile
                    </Button>
                </Link>
                <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-foreground">
                    <Settings className="w-5 h-5 mr-3" />
                    Settings
                </Button>
                <Button
                    variant="ghost"
                    className="w-full justify-start text-muted-foreground hover:text-destructive"
                    onClick={() => signOut({ callbackUrl: '/' })}
                >
                    <LogOut className="w-5 h-5 mr-3" />
                    Log Out
                </Button>
            </div>
        </div>
    );
}
