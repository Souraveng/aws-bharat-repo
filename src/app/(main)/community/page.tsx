"use client";

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Users, Send, Video, Mic, PenTool, Camera } from 'lucide-react';
import { cn } from '@/lib/utils';

const fields = [
    { id: 'tech', name: 'Tech Reviewers', icon: Video },
    { id: 'podcast', name: 'Podcasters', icon: Mic },
    { id: 'writers', name: 'Bloggers & Writers', icon: PenTool },
    { id: 'photo', name: 'Photographers', icon: Camera },
];

export default function CommunityPage() {
    const [selectedField, setSelectedField] = useState(fields[0].id);
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState<Record<string, { text: string, sender: string }[]>>({
        tech: [
            { sender: 'Alex', text: 'Has anyone tried the new M3 Max chips for rendering?' },
            { sender: 'Sam', text: 'Yes, it cuts render times in half compared to M1.' }
        ],
        podcast: [
            { sender: 'Jordan', text: 'What is the best budget XLR mic right now?' }
        ],
        writers: [],
        photo: []
    });

    const activeField = fields.find(f => f.id === selectedField)!;
    const currentMessages = messages[selectedField] || [];

    const sendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim()) return;

        setMessages(prev => ({
            ...prev,
            [selectedField]: [...(prev[selectedField] || []), { sender: 'You', text: message }]
        }));
        setMessage('');
    };

    return (
        <div className="flex flex-col space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Creator Community</h1>
                <p className="text-muted-foreground">Connect with creators in your niche, share ideas, and collaborate.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Sidebar for fields */}
                <Card className="md:col-span-1 h-[600px] flex flex-col">
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2 text-lg">
                            <Users className="w-5 h-5" />
                            <span>Fields</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 overflow-y-auto space-y-2">
                        {fields.map(field => (
                            <button
                                key={field.id}
                                onClick={() => setSelectedField(field.id)}
                                className={cn(
                                    "w-full flex items-center space-x-3 px-4 py-3 rounded-md transition-colors text-left",
                                    selectedField === field.id
                                        ? "bg-primary text-primary-foreground font-medium"
                                        : "hover:bg-muted text-foreground"
                                )}
                            >
                                <field.icon className="w-5 h-5" />
                                <span>{field.name}</span>
                            </button>
                        ))}
                    </CardContent>
                </Card>

                {/* Chat Area */}
                <Card className="md:col-span-3 h-[600px] flex flex-col">
                    <CardHeader className="border-b">
                        <CardTitle className="flex items-center space-x-2 text-lg">
                            <activeField.icon className="w-5 h-5 text-primary" />
                            <span>{activeField.name} Discussion</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col p-6 overflow-hidden relative">
                        <div className="flex-1 overflow-y-auto space-y-6 mb-4 pr-2">
                            {currentMessages.length === 0 ? (
                                <div className="h-full flex items-center justify-center text-center text-muted-foreground">
                                    No messages yet. Start the conversation!
                                </div>
                            ) : (
                                currentMessages.map((msg, i) => (
                                    <div key={i} className={cn(
                                        "flex flex-col max-w-[80%]",
                                        msg.sender === 'You' ? "ml-auto items-end" : "mr-auto items-start"
                                    )}>
                                        <span className="text-xs text-muted-foreground mb-1 px-1">{msg.sender}</span>
                                        <div className={cn(
                                            "px-4 py-3 rounded-2xl",
                                            msg.sender === 'You'
                                                ? "bg-primary text-primary-foreground rounded-tr-sm"
                                                : "bg-muted text-foreground rounded-tl-sm"
                                        )}>
                                            {msg.text}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        <form onSubmit={sendMessage} className="flex items-center space-x-2 mt-auto pt-4 border-t border-border/50">
                            <Input
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder={`Message ${activeField.name}...`}
                                className="flex-1 rounded-full"
                            />
                            <Button type="submit" size="icon" className="rounded-full">
                                <Send className="w-4 h-4" />
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
