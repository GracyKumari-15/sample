import React, { useState } from 'react';
import BackToHome from '@/components/BackToHome';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Copy, Download, FileText } from 'lucide-react';

const Summarizer = () => {
  const [inputText, setInputText] = useState('');
  const [summary, setSummary] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const wordCount = inputText.trim().split(/\s+/).filter(word => word.length > 0).length;
  const charCount = inputText.length;

  const handleSummarize = async () => {
    if (!inputText.trim()) {
      toast({
        title: "No Text to Summarize ❌",
        description: "Please enter some text to summarize."
      });
      return;
    }

    setIsProcessing(true);
    
    try {
      // Simple extractive summarization algorithm
      const sentences = inputText.split(/[.!?]+/).filter(s => s.trim().length > 0);
      
      if (sentences.length <= 2) {
        setSummary(inputText.trim());
        toast({
          title: "Summary Generated! ✨",
          description: "Text is already concise."
        });
        setIsProcessing(false);
        return;
      }

      // Score sentences based on word frequency and position
      const words = inputText.toLowerCase().match(/\b\w+\b/g) || [];
      const wordFreq: { [key: string]: number } = {};
      
      words.forEach(word => {
        if (word.length > 3) { // Ignore short words
          wordFreq[word] = (wordFreq[word] || 0) + 1;
        }
      });

      const sentenceScores = sentences.map((sentence, index) => {
        const sentenceWords = sentence.toLowerCase().match(/\b\w+\b/g) || [];
        let score = 0;
        
        sentenceWords.forEach(word => {
          if (wordFreq[word]) {
            score += wordFreq[word];
          }
        });
        
        // Boost early sentences slightly
        if (index < sentences.length * 0.3) {
          score *= 1.2;
        }
        
        return { sentence: sentence.trim(), score, index };
      });

      // Select top sentences for summary (aim for ~50% of original length)
      const summaryLength = Math.max(1, Math.floor(sentences.length * 0.5));
      const topSentences = sentenceScores
        .sort((a, b) => b.score - a.score)
        .slice(0, summaryLength)
        .sort((a, b) => a.index - b.index)
        .map(item => item.sentence);

      const generatedSummary = topSentences.join('. ') + '.';
      setSummary(generatedSummary);
      
      toast({
        title: "Summary Generated! ✨",
        description: `Reduced from ${sentences.length} to ${summaryLength} sentences.`
      });
    } catch (error) {
      console.error('Summarization Error:', error);
      toast({
        title: "Summarization Failed ❌",
        description: "Failed to generate summary. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const copySummary = () => {
    navigator.clipboard.writeText(summary);
    toast({
      title: "Copied! 📝",
      description: "Summary copied to clipboard."
    });
  };

  const downloadSummary = () => {
    const blob = new Blob([summary], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'text-summary.txt';
    a.click();
    URL.revokeObjectURL(url);
    
    toast({
      title: "Downloaded! 📄",
      description: "Summary file has been downloaded."
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
      <BackToHome />
      
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="welcome-title text-4xl md:text-5xl font-bold mb-4">
              📝 Text Summarizer
            </h1>
            <p className="text-lg text-muted-foreground" style={{ fontFamily: 'Times New Roman, serif' }}>
              Transform lengthy text into concise, meaningful summaries instantly
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Input Section */}
            <Card className="h-fit">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Input Text
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Enter your text here to generate a summary..."
                  className="min-h-80 resize-none"
                />
                
                <div className="flex justify-between items-center text-sm text-muted-foreground">
                  <div className="flex gap-4">
                    <span>Words: {wordCount}</span>
                    <span>Characters: {charCount}</span>
                  </div>
                </div>
                
                <Button 
                  onClick={handleSummarize} 
                  className="w-full"
                  disabled={!inputText.trim() || isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Summarizing...
                    </>
                  ) : (
                    <>
                      ✨ Summarize Text
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Output Section */}
            <Card className="h-fit">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-lg">📄</span>
                  Generated Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-muted/30 rounded-lg p-4 min-h-80">
                  {summary ? (
                    <p className="text-sm leading-relaxed">{summary}</p>
                  ) : (
                    <div className="text-center text-muted-foreground h-full flex items-center justify-center">
                      <div>
                        <div className="text-4xl mb-4">📋</div>
                        <p>Summary will appear here after processing</p>
                      </div>
                    </div>
                  )}
                </div>
                
                {summary && (
                  <>
                    <div className="text-sm text-muted-foreground">
                      Summary length: {summary.trim().split(/\s+/).filter(w => w.length > 0).length} words
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <Button 
                        variant="outline" 
                        onClick={copySummary}
                        className="w-full"
                      >
                        <Copy className="mr-2 h-4 w-4" />
                        📝 Copy
                      </Button>
                      <Button 
                        variant="outline" 
                        onClick={downloadSummary}
                        className="w-full"
                      >
                        <Download className="mr-2 h-4 w-4" />
                        📄 Download
                      </Button>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Feature Highlights */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <div className="text-center p-4">
              <div className="text-3xl mb-2">🎯</div>
              <h3 className="font-semibold mb-2">Smart Extraction</h3>
              <p className="text-sm text-muted-foreground">Identifies key sentences and important information</p>
            </div>
            <div className="text-center p-4">
              <div className="text-3xl mb-2">⚡</div>
              <h3 className="font-semibold mb-2">Instant Results</h3>
              <p className="text-sm text-muted-foreground">Generate summaries in seconds, not minutes</p>
            </div>
            <div className="text-center p-4">
              <div className="text-3xl mb-2">📊</div>
              <h3 className="font-semibold mb-2">Preserves Meaning</h3>
              <p className="text-sm text-muted-foreground">Maintains context and important details</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Summarizer;