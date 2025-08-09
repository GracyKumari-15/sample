import React, { useState, useRef } from 'react';
import BackToHome from '@/components/BackToHome';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { Upload, Search, Copy, Download } from 'lucide-react';
import Tesseract from 'tesseract.js';

const KeywordScout = () => {
  const [activeTab, setActiveTab] = useState('text');
  
  // Text section states
  const [inputText, setInputText] = useState('');
  const [textKeyword, setTextKeyword] = useState('');
  const [textResult, setTextResult] = useState('');
  
  // Image section states
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [extractedText, setExtractedText] = useState('');
  const [imageKeyword, setImageKeyword] = useState('');
  const [imageResult, setImageResult] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const highlightKeyword = (text: string, keyword: string) => {
    if (!keyword.trim()) return text;
    
    const regex = new RegExp(`(${keyword.trim()})`, 'gi');
    return text.replace(regex, '<mark style="background-color: #fef3c7; padding: 2px 4px; border-radius: 3px;">$1</mark>');
  };

  const handleTextSearch = () => {
    if (!inputText.trim() || !textKeyword.trim()) {
      toast({
        title: "Missing Input ❌",
        description: "Please enter both text and keyword to search."
      });
      return;
    }

    const highlighted = highlightKeyword(inputText, textKeyword);
    setTextResult(highlighted);
    
    toast({
      title: "Search Complete! 🔍",
      description: "Keyword highlighted in the text."
    });
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
      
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
        title: "Text Extracted! 🎉",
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

  const handleImageSearch = () => {
    if (!extractedText.trim() || !imageKeyword.trim()) {
      toast({
        title: "Missing Input ❌",
        description: "Please extract text and enter keyword to search."
      });
      return;
    }

    const highlighted = highlightKeyword(extractedText, imageKeyword);
    setImageResult(highlighted);
    
    toast({
      title: "Search Complete! 🔍",
      description: "Keyword highlighted in the extracted text."
    });
  };

  const copyResult = (result: string) => {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = result;
    navigator.clipboard.writeText(tempDiv.textContent || '');
    toast({
      title: "Copied! 📝",
      description: "Result copied to clipboard."
    });
  };

  const downloadResult = (result: string, filename: string) => {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = result;
    const blob = new Blob([tempDiv.textContent || ''], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    
    toast({
      title: "Downloaded! 📄",
      description: "Result file has been downloaded."
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
      <BackToHome />
      
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="welcome-title text-4xl md:text-5xl font-bold mb-4">
              🔑 Keyword Scout
            </h1>
            <p className="text-lg text-muted-foreground" style={{ fontFamily: 'Times New Roman, serif' }}>
              Search and highlight keywords in text or extract keywords from images
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="text">📝 Text Search</TabsTrigger>
              <TabsTrigger value="image">🖼️ Image Search</TabsTrigger>
            </TabsList>

            {/* Text Search Tab */}
            <TabsContent value="text" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Input Section</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Enter Text</label>
                      <Textarea
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        placeholder="Enter your text here..."
                        className="min-h-32"
                      />
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium mb-2 block">Search Keyword</label>
                      <Input
                        value={textKeyword}
                        onChange={(e) => setTextKeyword(e.target.value)}
                        placeholder="Enter keyword to search..."
                      />
                    </div>
                    
                    <Button onClick={handleTextSearch} className="w-full">
                      <Search className="mr-2 h-4 w-4" />
                      🔍 Fetch
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Search Results</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div 
                      className="bg-muted/30 rounded-lg p-4 min-h-32 max-h-64 overflow-y-auto"
                      dangerouslySetInnerHTML={{ __html: textResult || 'Results will appear here...' }}
                    />
                    
                    {textResult && (
                      <div className="grid grid-cols-2 gap-2">
                        <Button 
                          variant="outline" 
                          onClick={() => copyResult(textResult)}
                        >
                          <Copy className="mr-2 h-4 w-4" />
                          📝 Copy
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => downloadResult(textResult, 'text-search-result.txt')}
                        >
                          <Download className="mr-2 h-4 w-4" />
                          📄 Download
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Image Search Tab */}
            <TabsContent value="image" className="space-y-6">
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Image Upload */}
                <Card>
                  <CardHeader>
                    <CardTitle>📸 Upload Image</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div 
                      className="border-2 border-dashed border-primary/20 rounded-lg p-6 text-center cursor-pointer hover:border-primary/40 transition-colors"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      {imagePreview ? (
                        <img 
                          src={imagePreview} 
                          alt="Preview" 
                          className="max-w-full max-h-48 mx-auto rounded-lg"
                        />
                      ) : (
                        <div>
                          <Upload className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                          <p className="text-sm text-muted-foreground">Upload JPG, JPEG, or PNG</p>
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
                      <p className="text-center text-primary animate-pulse text-sm">
                        🔄 Extracting text...
                      </p>
                    )}
                  </CardContent>
                </Card>

                {/* Search Controls */}
                <Card>
                  <CardHeader>
                    <CardTitle>Keyword Search</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Extracted Text</label>
                      <Textarea
                        value={extractedText}
                        onChange={(e) => setExtractedText(e.target.value)}
                        placeholder="Extracted text will appear here..."
                        className="min-h-24 text-xs"
                        readOnly={isProcessing}
                      />
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium mb-2 block">Search Keyword</label>
                      <Input
                        value={imageKeyword}
                        onChange={(e) => setImageKeyword(e.target.value)}
                        placeholder="Enter keyword..."
                      />
                    </div>
                    
                    <Button onClick={handleImageSearch} className="w-full" disabled={!extractedText}>
                      <Search className="mr-2 h-4 w-4" />
                      🔍 Fetch
                    </Button>
                  </CardContent>
                </Card>

                {/* Results */}
                <Card>
                  <CardHeader>
                    <CardTitle>Highlighted Results</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div 
                      className="bg-muted/30 rounded-lg p-4 min-h-32 max-h-48 overflow-y-auto text-xs"
                      dangerouslySetInnerHTML={{ __html: imageResult || 'Results will appear here...' }}
                    />
                    
                    {imageResult && (
                      <div className="grid grid-cols-2 gap-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => copyResult(imageResult)}
                        >
                          <Copy className="mr-2 h-3 w-3" />
                          Copy
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => downloadResult(imageResult, 'image-search-result.txt')}
                        >
                          <Download className="mr-2 h-3 w-3" />
                          Download
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default KeywordScout;