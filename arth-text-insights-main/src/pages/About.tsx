import React from 'react';
import BackToHome from '@/components/BackToHome';
import FloatingEmojis from '@/components/FloatingEmojis';

const About = () => {
  return (
    <div className="min-h-screen">
      <FloatingEmojis />
      <BackToHome />
      
      <main className="relative z-10 container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-violet-primary to-pink-primary bg-clip-text text-transparent">
              About Arth
            </h1>
          </div>
          
          <div className="bg-card/50 backdrop-blur-sm rounded-2xl shadow-xl p-8 md:p-12">
            <div className="prose prose-lg max-w-none text-foreground">
              <p className="text-lg leading-relaxed mb-6">
                Welcome to Arth—a professional, AI-powered text recognition and analysis platform designed to help businesses and individuals extract meaningful insights from visual content. 🚀
              </p>
              
              <p className="text-lg leading-relaxed mb-6">
                Inspired by the Sanskrit word "Arth," which stands for purpose, sense, and significance, our platform is dedicated to bridging the gap between visual information and digital understanding. Whether you're processing documents, analyzing images, or extracting data from visual content, Arth provides enterprise-grade solutions powered by cutting-edge artificial intelligence. 🤖
              </p>
              
              <p className="text-lg leading-relaxed mb-6">
                Our professional approach focuses on accuracy, efficiency, and reliability, offering seamless integration capabilities for businesses of all sizes. From optical character recognition to advanced text analysis, we provide the tools you need to transform visual data into actionable insights. 📊
              </p>
              
              <p className="text-lg leading-relaxed">
                Experience the future of text recognition with Arth's professional-grade AI solutions. ✨
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default About;