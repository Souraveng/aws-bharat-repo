"use client";

import React, { useState } from 'react';
import { useSession } from 'next-auth/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { User, Mail, Calendar, Shield, Edit2, Save, X } from 'lucide-react';

export default function ProfilePage() {
    const { data: session } = useSession();

    const [isEditing, setIsEditing] = useState(false);

    // Form state
    const [profile, setProfile] = useState({
        name: session?.user?.name || 'Guest User',
        email: session?.user?.email || 'guest@example.com',
        image: session?.user?.image || null,
        bio: 'Tech enthusiast and content creator.',
        fields: 'Tech Reviews, Podcasting',
    });

    const handleSave = () => {
        // Here you would typically save to your backend
        setIsEditing(false);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
                    <p className="text-muted-foreground">Manage your account settings and preferences.</p>
                </div>
                {!isEditing ? (
                    <Button onClick={() => setIsEditing(true)} variant="outline">
                        <Edit2 className="w-4 h-4 mr-2" />
                        Edit Profile
                    </Button>
                ) : (
                    <div className="flex space-x-2">
                        <Button onClick={() => setIsEditing(false)} variant="ghost">
                            <X className="w-4 h-4 mr-2" />
                            Cancel
                        </Button>
                        <Button onClick={handleSave}>
                            <Save className="w-4 h-4 mr-2" />
                            Save
                        </Button>
                    </div>
                )}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>User Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center space-x-4">
                        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
                            {profile.image ? (
                                <img src={profile.image} alt={profile.name} className="w-full h-full object-cover" />
                            ) : (
                                <User className="w-10 h-10 text-primary" />
                            )}
                        </div>
                        <div className="flex-1 max-w-md">
                            {isEditing ? (
                                <Input
                                    value={profile.name}
                                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                                    className="text-xl font-bold mb-2 h-10"
                                />
                            ) : (
                                <h2 className="text-2xl font-bold">{profile.name}</h2>
                            )}
                            <p className="text-muted-foreground">{profile.email}</p>
                        </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="flex flex-col space-y-2 p-4 bg-muted/50 rounded-md md:col-span-2">
                            <div className="text-sm font-medium text-muted-foreground">Bio</div>
                            {isEditing ? (
                                <textarea
                                    value={profile.bio}
                                    onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                                    className="w-full min-h-[100px] p-3 rounded-md border border-input bg-background text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                />
                            ) : (
                                <div className="text-sm">{profile.bio}</div>
                            )}
                        </div>

                        <div className="flex flex-col space-y-2 p-4 bg-muted/50 rounded-md md:col-span-2">
                            <div className="text-sm font-medium text-muted-foreground">Content Creation Fields</div>
                            {isEditing ? (
                                <Input
                                    value={profile.fields}
                                    onChange={(e) => setProfile({ ...profile, fields: e.target.value })}
                                    placeholder="e.g. Photography, Podcasting"
                                />
                            ) : (
                                <div className="text-sm font-medium">{profile.fields}</div>
                            )}
                        </div>

                        <div className="flex items-center space-x-3 p-4 bg-muted/50 rounded-md">
                            <Mail className="w-5 h-5 text-muted-foreground" />
                            <div>
                                <div className="text-sm font-medium">Email Address</div>
                                <div className="text-sm text-muted-foreground">{profile.email}</div>
                            </div>
                        </div>
                        <div className="flex items-center space-x-3 p-4 bg-muted/50 rounded-md">
                            <Calendar className="w-5 h-5 text-muted-foreground" />
                            <div>
                                <div className="text-sm font-medium">Joined</div>
                                <div className="text-sm text-muted-foreground">October 2023</div>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
