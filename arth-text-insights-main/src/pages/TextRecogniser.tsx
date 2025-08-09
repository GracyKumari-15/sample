import React, { useState, useRef } from 'react';
import BackToHome from '@/components/BackToHome';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Upload, Copy, Download } from 'lucide-react';
import Tesseract from 'tesseract.js';

const TextRecogniser = () => {
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [extractedText, setExtractedText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
      <BackToHome />
      
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="welcome-title text-4xl md:text-5xl font-bold mb-4">
              🔍 Text Recogniser
            </h1>
            <p className="text-lg text-muted-foreground" style={{ fontFamily: 'Times New Roman, serif' }}>
              Upload an image and extract text using advanced OCR technology
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Upload Section */}
            <Card>
              <CardHeader>
                <CardTitle>📸 Upload Image</CardTitle>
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
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
                    <p className="text-primary animate-pulse">
                      🔄 Extracting text from image...
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Results Section */}
            <Card>
              <CardHeader>
                <CardTitle>✍️ Extracted Text</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  value={extractedText}
                  onChange={(e) => setExtractedText(e.target.value)}
                  placeholder="Extracted text will appear here..."
                  className="min-h-64 resize-none"
                />
                
                {extractedText && (
                  <div className="grid grid-cols-2 gap-4">
                    <Button 
                      variant="outline" 
                      onClick={copyText}
                      className="w-full"
                    >
                      <Copy className="mr-2 h-4 w-4" />
                      📝 Copy Text
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={downloadText}
                      className="w-full"
                    >
                      <Download className="mr-2 h-4 w-4" />
                      📄 Download Text
                    </Button>
                  </div>
                )}

                {!extractedText && !isProcessing && (
                  <div className="text-center text-muted-foreground py-8">
                    <div className="text-4xl mb-2">📄</div>
                    <p>Upload an image to extract text</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Feature Highlights */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <div className="text-center p-4">
              <div className="text-3xl mb-2">🎯</div>
              <h3 className="font-semibold mb-2">High Accuracy</h3>
              <p className="text-sm text-muted-foreground">Advanced OCR technology for precise text extraction</p>
            </div>
            <div className="text-center p-4">
              <div className="text-3xl mb-2">⚡</div>
              <h3 className="font-semibold mb-2">Fast Processing</h3>
              <p className="text-sm text-muted-foreground">Quick text recognition from your images</p>
            </div>
            <div className="text-center p-4">
              <div className="text-3xl mb-2">🔒</div>
              <h3 className="font-semibold mb-2">Privacy Focused</h3>
              <p className="text-sm text-muted-foreground">All processing happens locally in your browser</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TextRecogniser;