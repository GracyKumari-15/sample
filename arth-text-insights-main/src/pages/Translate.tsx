import React, { useState, useRef } from 'react';
import BackToHome from '@/components/BackToHome';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from '@/hooks/use-toast';
import { Copy, Download, Upload } from 'lucide-react';
import Tesseract from 'tesseract.js';

const Translate = () => {
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('hi');
  const [uploadedImage, setUploadedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [extractedText, setExtractedText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
    { code: 'es', name: 'Spanish', flag: '🇪🇸' },
    { code: 'fr', name: 'French', flag: '🇫🇷' },
    { code: 'ta', name: 'Tamil', flag: '🇮🇳' },
    { code: 'te', name: 'Telugu', flag: '🇮🇳' },
    { code: 'zh', name: 'Chinese', flag: '🇨🇳' },
    { code: 'ar', name: 'Arabic', flag: '🇸🇦' },
  ];

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const extractTextFromImage = async () => {
    if (!uploadedImage) return;
    
    setIsProcessing(true);
    try {
      const { data: { text } } = await Tesseract.recognize(uploadedImage, 'eng');
      setExtractedText(text);
      toast({
        title: "Text Extracted Successfully! 📝",
        description: "Text has been extracted from the image.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to extract text from image.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const translateText = async (text: string) => {
    if (!text.trim()) {
      toast({
        title: "No Text",
        description: "Please enter some text to translate.",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);
    try {
      // Mock translation - in real app, use LibreTranslate or Google Translate API
      const mockTranslations: { [key: string]: string } = {
        'hi': 'यह एक नमूना अनुवाद है',
        'es': 'Esta es una traducción de muestra',
        'fr': 'Ceci est une traduction d\'exemple',
        'ta': 'இது ஒரு மாதிரி மொழிபெயர்ப்பு',
        'te': 'ఇది ఒక నమూనా అనువాదం',
        'zh': '这是一个示例翻译',
        'ar': 'هذه ترجمة عينة',
        'en': text
      };

      const translated = mockTranslations[selectedLanguage] || `[${selectedLanguage.toUpperCase()}] ${text}`;
      setTranslatedText(translated);
      
      toast({
        title: "Translation Complete! 🌍",
        description: `Text translated to ${languages.find(l => l.code === selectedLanguage)?.name}`,
      });
    } catch (error) {
      toast({
        title: "Translation Error",
        description: "Failed to translate text.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied! 📋",
      description: "Text copied to clipboard.",
    });
  };

  const downloadText = (text: string, filename: string) => {
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-light via-pink-light to-blue-light">
      <BackToHome />
      
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-violet-primary to-pink-primary bg-clip-text text-transparent">
            🌍 Universal Translator
          </h1>
          <p className="text-lg text-muted-foreground" style={{ fontFamily: 'Times New Roman, serif' }}>
            Translate text directly or extract and translate from images
          </p>
        </div>

        <Card className="max-w-4xl mx-auto shadow-xl">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl">Translation Hub</CardTitle>
                <CardDescription>Choose your input method and target language</CardDescription>
              </div>
              <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                <SelectTrigger className="w-[200px]">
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
          </CardHeader>

          <CardContent>
            <Tabs defaultValue="text" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="text">📝 Text Input</TabsTrigger>
                <TabsTrigger value="image">🖼️ Image Input</TabsTrigger>
              </TabsList>

              <TabsContent value="text" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <label className="text-sm font-medium">Enter Text to Translate</label>
                    <Textarea
                      placeholder="Enter your text here..."
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      className="min-h-[200px] resize-none"
                    />
                    <Button 
                      onClick={() => translateText(inputText)}
                      disabled={isProcessing || !inputText.trim()}
                      className="w-full"
                    >
                      {isProcessing ? "🔄 Translating..." : "🌍 Translate"}
                    </Button>
                  </div>

                  <div className="space-y-4">
                    <label className="text-sm font-medium">Translation Result</label>
                    <Textarea
                      value={translatedText}
                      readOnly
                      className="min-h-[200px] resize-none bg-muted"
                      placeholder="Translation will appear here..."
                    />
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        onClick={() => copyToClipboard(translatedText)}
                        disabled={!translatedText}
                        className="flex-1"
                      >
                        <Copy className="w-4 h-4 mr-2" />
                        Copy
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => downloadText(translatedText, 'translation.txt')}
                        disabled={!translatedText}
                        className="flex-1"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="image" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <label className="text-sm font-medium">📸 Upload Image</label>
                    <div 
                      className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-gray-400 transition-colors"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      {imagePreview ? (
                        <img src={imagePreview} alt="Preview" className="max-w-full h-48 object-contain mx-auto rounded" />
                      ) : (
                        <div className="space-y-2">
                          <Upload className="w-12 h-12 mx-auto text-gray-400" />
                          <p className="text-gray-500">Click to upload image</p>
                          <p className="text-sm text-gray-400">JPG, JPEG, PNG</p>
                        </div>
                      )}
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".jpg,.jpeg,.png"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </div>
                    
                    <Button 
                      onClick={extractTextFromImage}
                      disabled={!uploadedImage || isProcessing}
                      className="w-full"
                    >
                      {isProcessing ? "🔄 Extracting..." : "📝 Extract Text"}
                    </Button>

                    {extractedText && (
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Extracted Text</label>
                        <Textarea
                          value={extractedText}
                          onChange={(e) => setExtractedText(e.target.value)}
                          className="min-h-[100px] resize-none"
                        />
                        <Button 
                          onClick={() => translateText(extractedText)}
                          disabled={isProcessing || !extractedText.trim()}
                          className="w-full"
                        >
                          {isProcessing ? "🔄 Translating..." : "🌍 Translate Extracted Text"}
                        </Button>
                      </div>
                    )}
                  </div>

                  <div className="space-y-4">
                    <label className="text-sm font-medium">Translation Result</label>
                    <Textarea
                      value={translatedText}
                      readOnly
                      className="min-h-[300px] resize-none bg-muted"
                      placeholder="Translation will appear here..."
                    />
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        onClick={() => copyToClipboard(translatedText)}
                        disabled={!translatedText}
                        className="flex-1"
                      >
                        <Copy className="w-4 h-4 mr-2" />
                        Copy
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => downloadText(translatedText, 'translation.txt')}
                        disabled={!translatedText}
                        className="flex-1"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Translate;