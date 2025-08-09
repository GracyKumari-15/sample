import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

const BackToHome = () => {
  return (
    <div className="fixed top-4 left-4 z-50">
      <Button asChild variant="outline" size="sm">
        <Link to="/" className="flex items-center space-x-2">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </Button>
    </div>
  );
};

export default BackToHome;