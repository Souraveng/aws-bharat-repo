import React from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ShieldAlert, CheckCircle, AlertTriangle, UploadCloud, Image as ImageIcon, Video, FileText } from 'lucide-react';

export default function AnalyzerPage() {
    return (
        <div className="relative space-y-6">
            <style dangerouslySetInnerHTML={{
                __html: `
                .animated-lines-bg {
                    position: absolute;
                    inset: -50vw;
                    z-index: -1;
                    pointer-events: none;
                    background: repeating-linear-gradient(
                        -45deg,
                        transparent,
                        transparent 40px,
                        rgba(234, 179, 8, 0.15) 40px,
                        rgba(234, 179, 8, 0.15) 43px
                    );
                    background-size: 118px 118px;
                    animation: linesMove 3s linear infinite;
                    -webkit-mask-image: radial-gradient(circle at center 200px, black 0%, transparent 60%);
                    mask-image: radial-gradient(circle at center 200px, black 0%, transparent 60%);
                }
                @keyframes linesMove {
                    0% { background-position: 0 0; }
                    100% { background-position: 118px 118px; }
                }
            `}} />
            <div className="animated-lines-bg"></div>

            <div className="flex items-center justify-between relative z-10">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Misinformation Analyzer</h1>
                    <p className="text-muted-foreground">Upload news, reels, or texts to detect bias and manipulation.</p>
                </div>
            </div>

            <Card className="border-2 border-dashed border-border p-8 text-center bg-muted/20">
                <div className="max-w-xl mx-auto space-y-4">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto">
                        <UploadCloud className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-lg">Upload Content to Analyze</h3>
                    <p className="text-sm text-muted-foreground">Select an image, video, or text document to analyze credibility, bias, and emotional manipulation instantly.</p>

                    <div className="flex justify-center gap-4 py-4">
                        <Button variant="outline" className="flex flex-col items-center justify-center h-24 w-24 gap-2 hover:border-primary hover:bg-primary/5 transition-all">
                            <ImageIcon className="w-8 h-8 text-muted-foreground" />
                            <span>Image</span>
                        </Button>
                        <Button variant="outline" className="flex flex-col items-center justify-center h-24 w-24 gap-2 hover:border-primary hover:bg-primary/5 transition-all">
                            <Video className="w-8 h-8 text-muted-foreground" />
                            <span>Video</span>
                        </Button>
                        <Button variant="outline" className="flex flex-col items-center justify-center h-24 w-24 gap-2 hover:border-primary hover:bg-primary/5 transition-all">
                            <FileText className="w-8 h-8 text-muted-foreground" />
                            <span>Text</span>
                        </Button>
                    </div>

                    <Button className="w-full max-w-[200px] mt-2">Analyze Content</Button>
                </div>
            </Card>

            <div className="grid gap-6 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Credibility Score</CardTitle>
                            <CardDescription>Source & Content</CardDescription>
                        </div>
                        <CheckCircle className="w-8 h-8 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-bold text-green-500 mb-2">85%</div>
                        <p className="text-sm">High Trust. Source confirmed by 3 independent fact-checkers.</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Bias Detection</CardTitle>
                            <CardDescription>Political / Ideological</CardDescription>
                        </div>
                        <AlertTriangle className="w-8 h-8 text-amber-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span>Left-Leaning</span>
                                <span className="font-semibold">Slight</span>
                            </div>
                            <div className="w-full bg-secondary h-2 rounded-full overflow-hidden">
                                <div className="bg-amber-500 h-full" style={{ width: '30%' }}></div>
                            </div>
                            <p className="text-xs text-muted-foreground mt-2">Highlights specific biases found in language.</p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Emotional Manipulation</CardTitle>
                            <CardDescription>Language Intent</CardDescription>
                        </div>
                        <ShieldAlert className="w-8 h-8 text-red-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="p-3 bg-red-500/10 text-red-600 rounded-md text-sm border border-red-200">
                            <p className="font-semibold mb-1">Detected Fear-Mongering</p>
                            <p>&quot;The devastating collapse will destroy your savings instantly...&quot;</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

        </div>
    );
}
