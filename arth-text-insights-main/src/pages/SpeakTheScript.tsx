import React, { useState, useRef } from 'react';
import BackToHome from '@/components/BackToHome';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Upload, Volume2, Copy, Download } from 'lucide-react';
import Tesseract from 'tesseract.js';

const SpeakTheScript = () => {
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [extractedText, setExtractedText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
    { code: 'es', name: 'Spanish', flag: '🇪🇸' },
    { code: 'fr', name: 'French', flag: '🇫🇷' },
    { code: 'ta', name: 'Tamil', flag: '🇮🇳' },
    { code: 'te', name: 'Telugu', flag: '🇮🇳' }
  ];

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
      
      // Extract text from image
      extractTextFromImage(file);
    }
  };

  const extractTextFromImage = async (file: File) => {
    setIsProcessing(true);
    try {
      const result = await Tesseract.recognize(file, 'eng', {
        logger: (m) => console.log(m)
      });
      setExtractedText(result.data.text);
      toast({
        title: "Text Extracted Successfully! 🎉",
        description: "Text has been extracted from the image."
      });
    } catch (error) {
      console.error('OCR Error:', error);
      toast({
        title: "Extraction Failed ❌",
        description: "Failed to extract text from image.",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const translateText = async (text: string, targetLanguage: string) => {
    // Simple translation placeholder - in real app, use Google Translate API or LibreTranslate
    if (targetLanguage === 'en') return text;
    
    // Mock translation for demo
    toast({
      title: "Translation Feature 🌐",
      description: "Translation API integration needed for full functionality."
    });
    return text;
  };

  const speakText = () => {
    if (!extractedText.trim()) {
      toast({
        title: "No Text to Speak ❌",
        description: "Please upload an image and extract text first."
      });
      return;
    }

    const utterance = new SpeechSynthesisUtterance(extractedText);
    utterance.lang = selectedLanguage;
    utterance.rate = 0.8;
    utterance.pitch = 1.2;
    
    // Try to find a female voice
    const voices = speechSynthesis.getVoices();
    const femaleVoice = voices.find(voice => 
      voice.lang.startsWith(selectedLanguage) && 
      (voice.name.includes('Female') || voice.name.includes('Google'))
    );
    
    if (femaleVoice) {
      utterance.voice = femaleVoice;
    }

    speechSynthesis.speak(utterance);
    
    toast({
      title: "Speaking Text 🎧",
      description: "Text is being read aloud."
    });
  };

  const copyText = () => {
    navigator.clipboard.writeText(extractedText);
    toast({
      title: "Copied! 📝",
      description: "Text copied to clipboard."
    });
  };

  const downloadText = () => {
    const blob = new Blob([extractedText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'extracted-text.txt';
    a.click();
    URL.revokeObjectURL(url);
    
    toast({
      title: "Downloaded! 📄",
      description: "Text file has been downloaded."
    });
  };

  const handleLanguageChange = async (language: string) => {
    setSelectedLanguage(language);
    if (extractedText) {
      const translatedText = await translateText(extractedText, language);
      setExtractedText(translatedText);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
      <BackToHome />
      
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="welcome-title text-4xl md:text-5xl font-bold mb-4">
              🎤 Text-to-Speech from Image
            </h1>
            <p className="text-lg text-muted-foreground" style={{ fontFamily: 'Times New Roman, serif' }}>
              Upload an image, extract text, and hear it spoken aloud in multiple languages
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Upload Section */}
            <Card>
              <CardHeader>
                <CardTitle>📸 Upload an Image</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div 
                  className="border-2 border-dashed border-primary/20 rounded-lg p-8 text-center cursor-pointer hover:border-primary/40 transition-colors"
                  onClick={() => fileInputRef.current?.click()}
                >
                  {imagePreview ? (
                    <img 
                      src={imagePreview} 
                      alt="Preview" 
                      className="max-w-full max-h-64 mx-auto rounded-lg"
                    />
                  ) : (
                    <div>
                      <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                      <p className="text-muted-foreground">Click to upload JPG, JPEG, or PNG</p>
                    </div>
                  )}
                </div>
                <Input
                  ref={fileInputRef}
                  type="file"
                  accept=".jpg,.jpeg,.png"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                {isProcessing && (
                  <p className="text-center text-primary animate-pulse">
                    🔄 Extracting text from image...
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Text & Controls Section */}
            <Card>
              <CardHeader>
                <CardTitle>✍️ Extracted Text</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  value={extractedText}
                  onChange={(e) => setExtractedText(e.target.value)}
                  placeholder="Extracted text will appear here..."
                  className="min-h-32 resize-none"
                />
                
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">🌐 Language</label>
                    <Select value={selectedLanguage} onValueChange={handleLanguageChange}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {languages.map((lang) => (
                          <SelectItem key={lang.code} value={lang.code}>
                            {lang.flag} {lang.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <Button 
                    onClick={speakText} 
                    className="w-full" 
                    disabled={!extractedText.trim()}
                  >
                    <Volume2 className="mr-2 h-4 w-4" />
                    🎧 Speak
                  </Button>

                  <div className="grid grid-cols-2 gap-2">
                    <Button 
                      variant="outline" 
                      onClick={copyText}
                      disabled={!extractedText.trim()}
                    >
                      <Copy className="mr-2 h-4 w-4" />
                      📝 Copy
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={downloadText}
                      disabled={!extractedText.trim()}
                    >
                      <Download className="mr-2 h-4 w-4" />
                      📄 Download
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpeakTheScript;