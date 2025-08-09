import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

interface ToolCardProps {
  emoji: string;
  title: string;
  isSubscription?: boolean;
}

const ToolCard = ({ emoji, title, isSubscription }: ToolCardProps) => {
  return (
    <Card 
      className={`card-hover cursor-pointer rounded-xl ${
        isSubscription 
          ? 'border-2 border-golden-border bg-gradient-to-br from-golden/20 to-golden/40' 
          : 'bg-card/50 backdrop-blur-sm hover:bg-card/80'
      }`}
    >
      <CardContent className="p-6 text-center">
        <div className="text-4xl mb-3">{emoji}</div>
        <h3 className={`font-semibold ${
          isSubscription ? 'text-golden-border' : 'text-foreground'
        }`}>
          {title}
        </h3>
      </CardContent>
    </Card>
  );
};

export default ToolCard;