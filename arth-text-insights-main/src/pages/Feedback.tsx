import React, { useState } from 'react';
import BackToHome from '@/components/BackToHome';
import FloatingEmojis from '@/components/FloatingEmojis';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Star } from 'lucide-react';

const Feedback = () => {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);

  return (
    <div className="min-h-screen">
      <FloatingEmojis />
      <BackToHome />
      
      <main className="relative z-10 container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-violet-primary to-pink-primary bg-clip-text text-transparent">
              We Value Your Feedback
            </h1>
            <p className="text-lg text-muted-foreground">
              Help us improve by sharing your experience with Arth
            </p>
          </div>
          
          <Card className="bg-card/50 backdrop-blur-sm shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl">Share Your Experience</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* User Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" placeholder="Your full name" />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="your@email.com" />
                </div>
              </div>

              {/* Rating */}
              <div>
                <Label className="text-base font-medium">Overall Rating</Label>
                <div className="flex items-center space-x-1 mt-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      className="p-1"
                      onMouseEnter={() => setHoveredRating(star)}
                      onMouseLeave={() => setHoveredRating(0)}
                      onClick={() => setRating(star)}
                    >
                      <Star
                        className={`w-8 h-8 ${
                          star <= (hoveredRating || rating)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-300'
                        } transition-colors`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Feedback Type */}
              <div>
                <Label className="text-base font-medium">Type of Feedback</Label>
                <RadioGroup defaultValue="general" className="mt-2">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="bug" id="bug" />
                    <Label htmlFor="bug">Bug Report</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="feature" id="feature" />
                    <Label htmlFor="feature">Feature Request</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="improvement" id="improvement" />
                    <Label htmlFor="improvement">Improvement Suggestion</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="general" id="general" />
                    <Label htmlFor="general">General Feedback</Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Feedback Message */}
              <div>
                <Label htmlFor="feedback">Your Feedback</Label>
                <Textarea 
                  id="feedback" 
                  placeholder="Please share your thoughts, suggestions, or report any issues you've encountered..." 
                  className="min-h-[150px] mt-2"
                />
              </div>

              {/* Additional Questions */}
              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4">Quick Questions</h3>
                
                <div className="space-y-4">
                  <div>
                    <Label className="text-base">How likely are you to recommend Arth to others?</Label>
                    <RadioGroup defaultValue="" className="mt-2">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="very-likely" id="very-likely" />
                        <Label htmlFor="very-likely">Very Likely</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="likely" id="likely" />
                        <Label htmlFor="likely">Likely</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="neutral" id="neutral" />
                        <Label htmlFor="neutral">Neutral</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="unlikely" id="unlikely" />
                        <Label htmlFor="unlikely">Unlikely</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div>
                    <Label htmlFor="improvements">What would you like to see improved?</Label>
                    <Input 
                      id="improvements" 
                      placeholder="User interface, speed, accuracy, new features, etc." 
                      className="mt-2"
                    />
                  </div>
                </div>
              </div>

              <Button className="w-full" size="lg">
                Submit Feedback
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Feedback;