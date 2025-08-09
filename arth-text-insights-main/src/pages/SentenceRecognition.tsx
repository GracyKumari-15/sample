import React, { useState, useRef } from 'react';
import BackToHome from '@/components/BackToHome';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { toast } from '@/hooks/use-toast';
import { Copy, Download, Upload, CheckCircle } from 'lucide-react';
import Tesseract from 'tesseract.js';

const SentenceRecognition = () => {
  const [uploadedImage, setUploadedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [extractedText, setExtractedText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [accuracy, setAccuracy] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];
      if (!validTypes.includes(file.type)) {
        toast({
          title: "Invalid File Type",
          description: "Please upload a JPG, JPEG, or PNG file.",
          variant: "destructive",
        });
        return;
      }

      setUploadedImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
      setExtractedText('');
      setAccuracy(null);
      setProgress(0);
    }
  };

  const processHandwrittenText = async () => {
    if (!uploadedImage) {
      toast({
        title: "No Image",
        description: "Please upload an image first.",
        variant: "destructive",
      });
      return;
    }
    
    setIsProcessing(true);
    setProgress(0);
    setExtractedText('');
    setAccuracy(null);

    try {
      const { data: { text, confidence } } = await Tesseract.recognize(
        uploadedImage, 
        'eng',
        {
          logger: m => {
            if (m.status === 'recognizing text') {
              setProgress(Math.round(m.progress * 100));
            }
          }
        }
      );

      // Clean up the text
      const cleanedText = text
        .replace(/\n\s*\n/g, '\n') // Remove multiple empty lines
        .replace(/^\s+|\s+$/g, '') // Trim whitespace
        .replace(/\s+/g, ' '); // Normalize spaces

      setExtractedText(cleanedText);
      setAccuracy(Math.round(confidence * 100));
      
      toast({
        title: "✅ Text Recognition Complete!",
        description: `Extracted text with ${Math.round(confidence * 100)}% confidence.`,
      });
    } catch (error) {
      console.error('OCR Error:', error);
      toast({
        title: "Recognition Failed",
        description: "Failed to extract text from the handwritten image. Please try with a clearer image.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
      setProgress(0);
    }
  };

  const copyToClipboard = () => {
    if (!extractedText) return;
    navigator.clipboard.writeText(extractedText);
    toast({
      title: "📋 Copied!",
      description: "Text copied to clipboard.",
    });
  };

  const downloadText = () => {
    if (!extractedText) return;
    const blob = new Blob([extractedText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'handwritten-text.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast({
      title: "💾 Downloaded!",
      description: "Text file saved successfully.",
    });
  };

  const getAccuracyColor = (accuracy: number) => {
    if (accuracy >= 90) return 'text-green-600';
    if (accuracy >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getAccuracyIcon = (accuracy: number) => {
    if (accuracy >= 90) return '🟢';
    if (accuracy >= 70) return '🟡';
    return '🔴';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-light via-pink-light to-blue-light">
      <BackToHome />
      
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-violet-primary to-pink-primary bg-clip-text text-transparent">
            ✍️ Handwritten Text Recognizer
          </h1>
          <p className="text-lg text-muted-foreground" style={{ fontFamily: 'Times New Roman, serif' }}>
            Upload handwritten notes and convert them to digital text with AI precision
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Upload Section */}
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  📤 Upload Handwritten Image
                </CardTitle>
                <CardDescription>
                  Accepts PNG, JPG, JPEG formats for best recognition results
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div 
                  className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-gray-400 transition-colors min-h-[300px] flex flex-col items-center justify-center"
                  onClick={() => fileInputRef.current?.click()}
                >
                  {imagePreview ? (
                    <div className="space-y-4">
                      <img 
                        src={imagePreview} 
                        alt="Uploaded handwriting" 
                        className="max-w-full max-h-64 object-contain mx-auto rounded shadow-md" 
                      />
                      <p className="text-sm text-gray-600">Click to change image</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <Upload className="w-16 h-16 mx-auto text-gray-400" />
                      <div>
                        <p className="text-lg font-medium text-gray-700">Upload Handwritten Image</p>
                        <p className="text-sm text-gray-500 mt-2">
                          Click here or drag and drop your handwritten note
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          Supported formats: PNG, JPG, JPEG
                        </p>
                      </div>
                    </div>
                  )}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".png,.jpg,.jpeg"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </div>

                {isProcessing && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>🔍 Processing handwriting...</span>
                      <span>{progress}%</span>
                    </div>
                    <Progress value={progress} className="w-full" />
                  </div>
                )}

                <Button 
                  onClick={processHandwrittenText}
                  disabled={!uploadedImage || isProcessing}
                  className="w-full"
                  size="lg"
                >
                  {isProcessing ? "🔄 Recognizing Text..." : "🔍 Extract Handwritten Text"}
                </Button>
              </CardContent>
            </Card>

            {/* Output Section */}
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  📄 Recognized Text Output
                  {accuracy !== null && (
                    <span className={`text-sm ${getAccuracyColor(accuracy)} flex items-center gap-1`}>
                      {getAccuracyIcon(accuracy)} {accuracy}% accuracy
                    </span>
                  )}
                </CardTitle>
                <CardDescription>
                  Extracted text from your handwritten image
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative">
                  <Textarea
                    value={extractedText}
                    readOnly
                    className="min-h-[300px] resize-none bg-muted text-base leading-relaxed"
                    placeholder={isProcessing ? "Processing your handwriting..." : "Upload an image to see the extracted text here..."}
                  />
                  {extractedText && (
                    <div className="absolute top-2 right-2">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    </div>
                  )}
                </div>

                {accuracy !== null && (
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">Recognition Quality:</span>
                      <span className={`font-bold ${getAccuracyColor(accuracy)}`}>
                        {accuracy >= 90 ? 'Excellent' : accuracy >= 70 ? 'Good' : 'Fair'}
                      </span>
                    </div>
                    <Progress value={accuracy} className="mt-2" />
                  </div>
                )}

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={copyToClipboard}
                    disabled={!extractedText}
                    className="flex-1"
                  >
                    <Copy className="w-4 h-4 mr-2" />
                    📝 Copy Text
                  </Button>
                  <Button
                    variant="outline"
                    onClick={downloadText}
                    disabled={!extractedText}
                    className="flex-1"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    💾 Download .txt
                  </Button>
                </div>

                {extractedText && (
                  <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
                    <strong>Pro Tip:</strong> For better accuracy, ensure good lighting and clear handwriting in your images.
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SentenceRecognition;