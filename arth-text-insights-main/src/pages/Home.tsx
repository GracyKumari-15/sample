import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import FloatingEmojis from '@/components/FloatingEmojis';
import ToolCard from '@/components/ToolCard';
import { useSubscription } from '@/context/SubscriptionContext';

const Home = () => {
  const navigate = useNavigate();
  const { isSubscriptionMode } = useSubscription();
  
  const tools = [
    { emoji: '🔍', title: 'Text Recogniser', path: '/text-recogniser' },
    { emoji: '🗣️', title: 'Speak the Script', path: '/speak-the-script' },
    { emoji: '👁️', title: 'Sentence Recognition', path: '/sentence-recognition' },
    { emoji: '📝', title: 'Summarizer', path: '/summarizer' },
    { emoji: '🔑', title: 'Keyword Scout', path: '/keyword-scout' },
    { emoji: '🌐', title: 'Translate', path: '/translate' },
  ];

  const handleToolClick = (path: string) => {
    if (path !== '#') {
      navigate(path);
    }
  };

  const handleSubscriptionClick = () => {
    if (isSubscriptionMode) {
      navigate('/subscription');
    }
  };

  return (
    <div className="min-h-screen">
      <FloatingEmojis />
      <Header />
      
      <main className="relative z-10">
        {/* Welcome Section */}
        <section className="container mx-auto px-4 py-16 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="welcome-title text-4xl md:text-5xl lg:text-6xl font-bold mb-6 relative inline-block underline-animation">
              Welcome!!!
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" style={{ fontFamily: 'Times New Roman, serif' }}>
              Transform your text processing experience with our intelligent suite of tools. From OCR to AI-powered analysis, we make text understanding effortless.
            </p>
          </div>
        </section>

        {/* Tools Section */}
        <section className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h2 className="tools-title text-2xl md:text-3xl lg:text-4xl font-bold mb-4 flex items-center justify-center gap-3">
              Powerful Text Processing Tools <span className="text-3xl">🚀</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed" style={{ fontFamily: 'Times New Roman, serif' }}>
              Discover our comprehensive suite of AI-powered tools designed to extract, analyze, and transform text in ways you never imagined. Each tool is crafted with precision to deliver exceptional results.
            </p>
          </div>

          {/* Tools Grid */}
          <div className="max-w-6xl mx-auto">
            {/* First Row - 3 tools */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              {tools.slice(0, 3).map((tool, index) => (
                <div key={index} onClick={() => handleToolClick(tool.path)} className="cursor-pointer">
                  <ToolCard emoji={tool.emoji} title={tool.title} />
                </div>
              ))}
            </div>
            
            {/* Second Row - 3 tools */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {tools.slice(3, 6).map((tool, index) => (
                <div key={index} onClick={() => handleToolClick(tool.path)} className="cursor-pointer">
                  <ToolCard emoji={tool.emoji} title={tool.title} />
                </div>
              ))}
            </div>
            
            {/* Subscription Section - Centered */}
            <div className="flex justify-center">
              <div 
                className={`w-full md:w-1/3 ${isSubscriptionMode ? 'cursor-pointer' : 'cursor-not-allowed opacity-50'}`}
                onClick={handleSubscriptionClick}
              >
                <ToolCard emoji="⭐" title="Subscription" isSubscription={true} />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;