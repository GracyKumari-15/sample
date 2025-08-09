import React, { useState, useRef, useEffect } from 'react';
import { Camera, CameraOff, Volume2, VolumeX, Download, Copy, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import BackToHome from '@/components/BackToHome';
import FloatingEmojis from '@/components/FloatingEmojis';
import { useToast } from '@/hooks/use-toast';
import * as tf from '@tensorflow/tfjs';
import Tesseract from 'tesseract.js';

const Subscription = () => {
  const [cameraActive, setCameraActive] = useState(false);
  const [detectedObjects, setDetectedObjects] = useState<Array<{name: string, confidence: number, box: number[]}>>([]);
  const [ocrResults, setOcrResults] = useState<string[]>([]);
  const [isDetecting, setIsDetecting] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [volume, setVolume] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const { toast } = useToast();

  // Sample object detection (simplified mock for demo)
  const mockDetectObjects = async () => {
    if (!cameraActive) return;
    
    setIsDetecting(true);
    
    // Mock detection results
    setTimeout(() => {
      const mockObjects = [
        { name: 'person', confidence: 0.95, box: [100, 100, 200, 300] },
        { name: 'phone', confidence: 0.87, box: [250, 150, 100, 200] },
        { name: 'book', confidence: 0.82, box: [50, 200, 150, 100] }
      ];
      setDetectedObjects(mockObjects);
      setIsDetecting(false);
      
      // Mock OCR for detected text areas
      setOcrResults(['Exit', 'Warning', 'Phone']);
    }, 2000);
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 640, height: 480 } 
      });
      streamRef.current = stream;
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      
      setCameraActive(true);
      toast({
        title: "Camera Started",
        description: "Live feed is now active"
      });
      
      // Start detection
      mockDetectObjects();
    } catch (error) {
      console.error('Camera access denied:', error);
      toast({
        title: "Camera Error",
        description: "Unable to access camera. Please grant permissions.",
        variant: "destructive"
      });
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
    setDetectedObjects([]);
    setOcrResults([]);
  };

  const speakText = (text: string) => {
    if (!volume || isSpeaking) return;
    
    setIsSpeaking(true);
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Try to use female voice
    const voices = speechSynthesis.getVoices();
    const femaleVoice = voices.find(voice => 
      voice.name.toLowerCase().includes('female') || 
      voice.name.toLowerCase().includes('woman') ||
      voice.name.toLowerCase().includes('zira') ||
      voice.name.toLowerCase().includes('hazel')
    );
    
    if (femaleVoice) {
      utterance.voice = femaleVoice;
    }
    
    utterance.rate = 0.9;
    utterance.pitch = 1.1;
    
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    speechSynthesis.speak(utterance);
  };

  const speakDetectedObjects = () => {
    const objectText = detectedObjects.map(obj => 
      `${obj.name} detected with ${Math.round(obj.confidence * 100)}% confidence`
    ).join('. ');
    
    const ocrText = ocrResults.length > 0 ? 
      `Text found: ${ocrResults.join(', ')}` : '';
    
    const fullText = [objectText, ocrText].filter(Boolean).join('. ');
    speakText(fullText);
  };

  const copyResults = () => {
    const results = [
      'Detected Objects:',
      ...detectedObjects.map(obj => `- ${obj.name} (${Math.round(obj.confidence * 100)}%)`),
      '',
      'OCR Results:',
      ...ocrResults.map(text => `- ${text}`)
    ].join('\n');
    
    navigator.clipboard.writeText(results);
    toast({
      title: "Copied!",
      description: "Results copied to clipboard"
    });
  };

  const downloadResults = () => {
    const results = [
      'SmartVision Detection Results',
      '='.repeat(30),
      '',
      'Detected Objects:',
      ...detectedObjects.map(obj => `- ${obj.name} (${Math.round(obj.confidence * 100)}%)`),
      '',
      'OCR Results:',
      ...ocrResults.map(text => `- ${text}`),
      '',
      `Generated at: ${new Date().toLocaleString()}`
    ].join('\n');
    
    const blob = new Blob([results], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'smartvision-results.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  return (
    <div className="min-h-screen">
      <FloatingEmojis />
      <BackToHome />
      
      <main className="relative z-10 container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            🎥 Live SmartVision
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real-time object detection, text recognition, and audio feedback
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: Camera Feed */}
          <Card className="overflow-hidden">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                📸 Live Camera Feed
                {isDetecting && <Loader2 className="h-4 w-4 animate-spin" />}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
                {cameraActive ? (
                  <>
                    <video 
                      ref={videoRef}
                      className="w-full h-full object-cover"
                      autoPlay
                      muted
                    />
                    <canvas 
                      ref={canvasRef}
                      className="absolute inset-0 pointer-events-none"
                    />
                    {/* Mock bounding boxes */}
                    {detectedObjects.map((obj, index) => (
                      <div
                        key={index}
                        className="absolute border-2 border-green-400 bg-green-400/20"
                        style={{
                          left: `${(obj.box[0] / 640) * 100}%`,
                          top: `${(obj.box[1] / 480) * 100}%`,
                          width: `${(obj.box[2] / 640) * 100}%`,
                          height: `${(obj.box[3] / 480) * 100}%`,
                        }}
                      >
                        <span className="bg-green-400 text-black px-1 text-xs rounded">
                          {obj.name} ({Math.round(obj.confidence * 100)}%)
                        </span>
                      </div>
                    ))}
                  </>
                ) : (
                  <div className="flex items-center justify-center h-full text-muted-foreground">
                    <div className="text-center">
                      <Camera className="h-16 w-16 mx-auto mb-4 opacity-50" />
                      <p>Click start to begin live detection</p>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="flex gap-2">
                <Button 
                  onClick={cameraActive ? stopCamera : startCamera}
                  variant={cameraActive ? "destructive" : "default"}
                  className="flex-1"
                >
                  {cameraActive ? (
                    <>
                      <CameraOff className="h-4 w-4 mr-2" />
                      Stop Camera
                    </>
                  ) : (
                    <>
                      <Camera className="h-4 w-4 mr-2" />
                      Start Camera
                    </>
                  )}
                </Button>
                
                <Button
                  onClick={() => setVolume(!volume)}
                  variant="outline"
                  size="icon"
                >
                  {volume ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Right: Results Panel */}
          <div className="space-y-6">
            {/* Detected Objects */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  🔍 Detected Objects
                  <Badge variant="secondary">{detectedObjects.length}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {detectedObjects.length > 0 ? (
                    detectedObjects.map((obj, index) => (
                      <div key={index} className="flex justify-between items-center p-2 bg-muted rounded">
                        <span className="font-medium">{obj.name}</span>
                        <Badge variant="outline">{Math.round(obj.confidence * 100)}%</Badge>
                      </div>
                    ))
                  ) : (
                    <p className="text-muted-foreground text-center py-4">
                      No objects detected yet
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* OCR Results */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  📝 OCR Results
                  <Badge variant="secondary">{ocrResults.length}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {ocrResults.length > 0 ? (
                    ocrResults.map((text, index) => (
                      <div key={index} className="p-2 bg-muted rounded">
                        <span>{text}</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-muted-foreground text-center py-4">
                      No text detected yet
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Controls */}
            <Card>
              <CardHeader>
                <CardTitle>🔊 Audio & Export</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button 
                  onClick={speakDetectedObjects}
                  disabled={!cameraActive || isSpeaking || (detectedObjects.length === 0 && ocrResults.length === 0)}
                  className="w-full"
                >
                  {isSpeaking ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Speaking...
                    </>
                  ) : (
                    <>
                      🎧 Speak Results
                    </>
                  )}
                </Button>
                
                <div className="flex gap-2">
                  <Button 
                    onClick={copyResults}
                    variant="outline"
                    disabled={detectedObjects.length === 0 && ocrResults.length === 0}
                    className="flex-1"
                  >
                    <Copy className="h-4 w-4 mr-2" />
                    Copy
                  </Button>
                  
                  <Button 
                    onClick={downloadResults}
                    variant="outline"
                    disabled={detectedObjects.length === 0 && ocrResults.length === 0}
                    className="flex-1"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Subscription;