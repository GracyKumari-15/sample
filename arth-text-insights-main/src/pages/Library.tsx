import React, { useState } from 'react';
import BackToHome from '@/components/BackToHome';
import FloatingEmojis from '@/components/FloatingEmojis';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Upload, Search, Trash2, Download, Eye } from 'lucide-react';

interface LibraryItem {
  id: string;
  name: string;
  type: 'image' | 'document';
  size: string;
  uploadDate: string;
  tags: string[];
}

const Library = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [libraryItems, setLibraryItems] = useState<LibraryItem[]>([
    {
      id: '1',
      name: 'Document_scan_001.jpg',
      type: 'image',
      size: '2.3 MB',
      uploadDate: '2024-01-15',
      tags: ['OCR', 'Document']
    },
    {
      id: '2',
      name: 'Business_card.png',
      type: 'image',
      size: '856 KB',
      uploadDate: '2024-01-14',
      tags: ['Business', 'Contact']
    },
    {
      id: '3',
      name: 'Invoice_template.pdf',
      type: 'document',
      size: '1.2 MB',
      uploadDate: '2024-01-13',
      tags: ['Invoice', 'Template']
    }
  ]);

  const handleDelete = (id: string) => {
    setLibraryItems(items => items.filter(item => item.id !== id));
  };

  const filteredItems = libraryItems.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="min-h-screen">
      <FloatingEmojis />
      <BackToHome />
      
      <main className="relative z-10 container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-violet-primary to-pink-primary bg-clip-text text-transparent">
              Your Library
            </h1>
            <p className="text-lg text-muted-foreground">
              Manage your uploaded files and documents
            </p>
          </div>
          
          {/* Upload Section */}
          <Card className="bg-card/50 backdrop-blur-sm shadow-xl mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="w-5 h-5" />
                Upload New Files
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center hover:border-muted-foreground/50 transition-colors">
                <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-lg font-medium mb-2">Drop files here or click to upload</p>
                <p className="text-sm text-muted-foreground mb-4">
                  Supports JPG, PNG, PDF files up to 10MB
                </p>
                <Button>Choose Files</Button>
              </div>
            </CardContent>
          </Card>

          {/* Search and Filter */}
          <Card className="bg-card/50 backdrop-blur-sm shadow-xl mb-8">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search files by name or tags..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button variant="outline">Filter</Button>
              </div>
            </CardContent>
          </Card>

          {/* Library Items */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <Card key={item.id} className="bg-card/50 backdrop-blur-sm shadow-xl card-hover">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="font-semibold truncate mb-1">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {item.size} • {item.uploadDate}
                      </p>
                    </div>
                    <Badge variant={item.type === 'image' ? 'default' : 'secondary'}>
                      {item.type}
                    </Badge>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {item.tags.map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Button size="sm" variant="outline">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      onClick={() => handleDelete(item.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <Card className="bg-card/50 backdrop-blur-sm shadow-xl">
              <CardContent className="p-12 text-center">
                <div className="text-6xl mb-4">📁</div>
                <h3 className="text-xl font-semibold mb-2">No files found</h3>
                <p className="text-muted-foreground">
                  {searchTerm ? 'Try adjusting your search terms' : 'Upload your first file to get started'}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};

export default Library;