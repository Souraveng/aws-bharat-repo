import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Lightbulb, Image as ImageIcon, Video, CalendarClock } from 'lucide-react';

export default function CreatorPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Content Creator Optimizer</h1>
                <p className="text-muted-foreground">Ideate, script, and optimize your content for maximum engagement.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <div className="flex items-center space-x-2">
                            <Lightbulb className="w-5 h-5 text-yellow-500" />
                            <CardTitle>Ideation & Scripting</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Topic or Keyword</label>
                            <Input placeholder="e.g. The future of AI in 2024" />
                        </div>
                        <Button className="w-full">Generate Ideas & Script</Button>

                        <div className="pt-4 border-t border-border mt-4">
                            <h3 className="text-sm font-medium mb-2">Generated Draft</h3>
                            <Textarea
                                className="min-h-[150px] resize-none"
                                placeholder="Your AI-generated script will appear here..."
                            />
                        </div>
                    </CardContent>
                </Card>

                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center space-x-2">
                                <ImageIcon className="w-5 h-5 text-indigo-500" />
                                <CardTitle>Thumbnail Analysis</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center text-muted-foreground">
                                <p>Upload a thumbnail image to evaluate relevance and text readability.</p>
                                <Button variant="outline" className="mt-4">Upload Image</Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <div className="flex items-center space-x-2">
                                <CalendarClock className="w-5 h-5 text-blue-500" />
                                <CardTitle>Posting Strategy</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">
                                Based on historical performance and current trends, we recommend posting at:
                            </p>
                            <div className="bg-primary/10 text-primary font-bold text-2xl text-center py-4 rounded-md">
                                Tuesday, 2:00 PM EST
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
