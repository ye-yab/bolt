import React, { useState } from 'react';
import { Student } from '../App';
import { ArrowLeft, Search, BookOpen, Volume2, Moon, Sun, Eye } from 'lucide-react';
import { SpeakerIcon } from './icons/CustomIcons';

interface BookLibraryProps {
  student: Student;
  onBackClick: () => void;
  onBookSelect: (bookId: string) => void;
  isHighContrast: boolean;
  isTTSEnabled: boolean;
}

interface Book {
  id: string;
  title: string;
  titleAmharic: string;
  author: string;
  description: string;
  cover: string;
  language: 'amharic' | 'english' | 'oromo'|'bilingual' ;
  category: 'folktale' | 'educational' | 'history' | 'science';
  readingLevel: 'beginner' | 'intermediate' | 'advanced';
  pages: number;
  hasAudio: boolean;
  hasIllustrations: boolean;
  isDownloaded: boolean;
  progress: number;
}

export const BookLibrary: React.FC<BookLibraryProps> = ({
  student,
  onBackClick,
  onBookSelect,
  isHighContrast,
  isTTSEnabled
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'folktale' | 'educational' | 'history' | 'science'>('all');
  const [selectedLanguage, setSelectedLanguage] = useState<'all' | 'amharic' | 'english' | 'oromo' | 'bilingual'>('all');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [readerMode, setReaderMode] = useState<'day' | 'night'>('day');
  
  const bgColor = isHighContrast ? 'bg-black' : 'bg-gradient-to-br from-amber-50 to-orange-50';
  const cardColor = isHighContrast ? 'bg-gray-800 border-white' : 'bg-white border-amber-200';
  const textColor = isHighContrast ? 'text-white' : 'text-gray-800';

  const books: Book[] = [
    {
      id: 'lion-whisker',
      title: 'The Lion\'s Whisker',
      titleAmharic: 'የአንበሳ ንብዝሁ',
      author: 'Ethiopian Folktale',
      description: 'A brave woman\'s journey to obtain a lion\'s whisker for love.',
      cover: '🦁',
      language: 'bilingual',
      category: 'folktale',
      readingLevel: 'beginner',
      pages: 12,
      hasAudio: true,
      hasIllustrations: true,
      isDownloaded: true,
      progress: 100
    },
    {
      id: 'queen-sheba',
      title: 'Queen of Sheba',
      titleAmharic: 'የሳባ ንግሥት',
      author: 'Historical Account',
      description: 'The legendary story of Queen Makeda and King Solomon.',
      cover: '👑',
      language: 'bilingual',
      category: 'history',
      readingLevel: 'intermediate',
      pages: 24,
      hasAudio: true,
      hasIllustrations: true,
      isDownloaded: true,
      progress: 45
    },
    {
      id: 'lucy-discovery',
      title: 'Lucy\'s Discovery',
      titleAmharic: 'የሉሲ ግኝት',
      author: 'Science for Kids',
      description: 'Learn about Lucy, the famous fossil found in Ethiopia.',
      cover: '🦴',
      language: 'bilingual',
      category: 'science',
      readingLevel: 'beginner',
      pages: 16,
      hasAudio: true,
      hasIllustrations: true,
      isDownloaded: false,
      progress: 0
    },
    {
      id: 'coffee-origin',
      title: 'The Origin of Coffee',
      titleAmharic: 'የቡና መነሻ',
      author: 'Ethiopian Legend',
      description: 'How Kaldi the goat herder discovered coffee in Ethiopia.',
      cover: '☕',
      language: 'bilingual',
      category: 'folktale',
      readingLevel: 'beginner',
      pages: 10,
      hasAudio: true,
      hasIllustrations: true,
      isDownloaded: true,
      progress: 0
    },
    {
      id: 'lalibela-churches',
      title: 'Churches of Lalibela',
      titleAmharic: 'የላሊበላ ቤተክርስቲያናት',
      author: 'Cultural Heritage',
      description: 'Explore the magnificent rock-hewn churches of Lalibela.',
      cover: '⛪',
      language: 'bilingual',
      category: 'history',
      readingLevel: 'intermediate',
      pages: 20,
      hasAudio: true,
      hasIllustrations: true,
      isDownloaded: false,
      progress: 0
    },
    {
      id: 'amharic-alphabet',
      title: 'Amharic Alphabet Fun',
      titleAmharic: 'የአማርኛ ፊደል ጨዋታ',
      author: 'Learning Series',
      description: 'Interactive book to learn Amharic fidel characters.',
      cover: '🔤',
      language: 'amharic',
      category: 'educational',
      readingLevel: 'beginner',
      pages: 33,
      hasAudio: true,
      hasIllustrations: true,
      isDownloaded: true,
      progress: 75
    }
  ];

  const speakText = (text: string, lang: string = 'am-ET') => {
    if (isTTSEnabled && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      speechSynthesis.speak(utterance);
    }
  };

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.titleAmharic.includes(searchTerm);
    const matchesCategory = selectedCategory === 'all' || book.category === selectedCategory;
    const matchesLanguage = selectedLanguage === 'all' || book.language === selectedLanguage;
    
    return matchesSearch && matchesCategory && matchesLanguage;
  });

  const openBookReader = (book: Book) => {
    setSelectedBook(book);
    onBookSelect(book.id);
  };

  const BookReader = ({ book }: { book: Book }) => (
    <div className={`fixed inset-0 z-50 ${readerMode === 'night' ? 'bg-gray-900' : 'bg-white'} overflow-y-auto`}>
      <div className="max-w-4xl mx-auto p-6">
        {/* Reader Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => setSelectedBook(null)}
            className={`p-2 rounded-full ${cardColor} border-2 hover:scale-105 transition-transform`}
          >
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setReaderMode(readerMode === 'day' ? 'night' : 'day')}
              className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
            >
              {readerMode === 'day' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
            
            <button
              onClick={() => speakText(book.titleAmharic)}
              className="p-2 rounded-full bg-blue-100 hover:bg-blue-200 transition-colors"
            >
              <SpeakerIcon className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Book Content */}
        <div className={`${cardColor} rounded-2xl p-8 border-2 shadow-lg`}>
          <div className="text-center mb-8">
            <div className="text-8xl mb-4">{book.cover}</div>
            <h1 className={`text-3xl font-bold ${readerMode === 'night' ? 'text-white' : textColor} font-abyssinica mb-2`}>
              {book.titleAmharic}
            </h1>
            <h2 className={`text-2xl ${readerMode === 'night' ? 'text-gray-300' : textColor} opacity-80 mb-4`}>
              {book.title}
            </h2>
            <p className={`text-lg ${readerMode === 'night' ? 'text-gray-400' : textColor} opacity-70`}>
              by {book.author}
            </p>
          </div>

          {/* Sample Content */}
          <div className="space-y-6 text-lg leading-relaxed">
            <div className={`p-6 rounded-lg ${readerMode === 'night' ? 'bg-gray-800' : 'bg-gray-50'}`}>
              <p className={`${readerMode === 'night' ? 'text-white' : textColor} font-abyssinica mb-4`}>
                ጀብዳ ድንጋይ ከአንድ ሀጢአተኛ ቆንጆ ወጣት ጋር ነበረች።
              </p>
              <p className={`${readerMode === 'night' ? 'text-gray-300' : textColor} opacity-80`}>
                There once was a brave young woman named Jebeda.
              </p>
              
              {/* Vocabulary Pop-up */}
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <h4 className="font-bold text-blue-800 mb-2 flex items-center">
                  <Eye className="w-4 h-4 mr-2" />
                  Vocabulary Helper
                </h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex justify-between">
                    <span className="font-abyssinica font-bold">ጀብዳ</span>
                    <span className="text-blue-600">Jebeda (brave)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-abyssinica font-bold">ወጣት</span>
                    <span className="text-blue-600">young woman</span>
                  </div>
                </div>
              </div>
            </div>

            <div className={`p-6 rounded-lg ${readerMode === 'night' ? 'bg-gray-800' : 'bg-gray-50'}`}>
              <p className={`${readerMode === 'night' ? 'text-white' : textColor} font-abyssinica mb-4`}>
                እሷ ጠንካራ እና ጠንካራ አንበሳ ንብዝህ ወደ ወፍጮ ሄደች።
              </p>
              <p className={`${readerMode === 'night' ? 'text-gray-300' : textColor} opacity-80`}>
                She needed to get a whisker from a fierce lion.
              </p>
            </div>
          </div>

          {/* Reading Controls */}
          <div className="flex items-center justify-center space-x-4 mt-8">
            <button
              onClick={() => speakText(book.titleAmharic + '. ' + book.description)}
              className="px-6 py-3 rounded-xl bg-green-500 text-white font-bold hover:bg-green-600 transition-colors flex items-center space-x-2"
            >
              <Volume2 className="w-5 h-5" />
              <span>Read Aloud</span>
            </button>
            
            <button className="px-6 py-3 rounded-xl bg-blue-500 text-white font-bold hover:bg-blue-600 transition-colors">
              Continue Reading
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  if (selectedBook) {
    return <BookReader book={selectedBook} />;
  }

  return (
    <div className={`min-h-screen ${bgColor} p-6`}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBackClick}
              className={`p-2 rounded-full ${cardColor} border-2 hover:scale-105 transition-transform`}
            >
              <ArrowLeft className="w-6 h-6 text-gray-600" />
            </button>
            <div>
              <h1 className={`text-3xl font-bold ${textColor} font-abyssinica`}>
                የመጽሐፍ ቤተ-መጽሐፍት (Book Library)
              </h1>
              <p className={`text-lg ${textColor} opacity-60`}>
                {student.name}'s Digital Library
              </p>
            </div>
          </div>
          <button
            onClick={() => speakText('Welcome to your digital library! Choose a book to start reading.')}
            className="p-3 rounded-full bg-amber-100 hover:bg-amber-200 transition-colors"
          >
            <SpeakerIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Search and Filters */}
        <div className="space-y-4 mb-8">
          {/* Search Bar */}
          <div className={`${cardColor} rounded-2xl p-4 border-2 shadow-lg`}>
            <div className="flex items-center space-x-3">
              <Search className="w-5 h-5 text-gray-500" />
              <input
                type="text"
                placeholder="Search books... / መጽሐፍት ፈልግ..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 bg-transparent outline-none text-lg"
              />
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-3">
            {[
              { id: 'all', label: 'All Books', amharic: 'ሁሉም መጽሐፍት' },
              { id: 'folktale', label: 'Folktales', amharic: 'ተረቶች' },
              { id: 'educational', label: 'Educational', amharic: 'ትምህርታዊ' },
              { id: 'history', label: 'History', amharic: 'ታሪክ' },
              { id: 'science', label: 'Science', amharic: 'ሳይንስ' }
            ].map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id as any)}
                className={`px-4 py-2 rounded-xl font-bold transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-amber-500 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <span className="font-abyssinica text-sm">{category.amharic}</span>
              </button>
            ))}
          </div>

          {/* Language Filters */}
          <div className="flex flex-wrap gap-3">
            {[
              { id: 'all', label: 'All Languages', amharic: 'ሁሉም ቋንቋዎች' },
              { id: 'amharic', label: 'Amharic', amharic: 'አማርኛ' },
              { id: 'english', label: 'English', amharic: 'እንግሊዝኛ' },
              { id: 'bilingual', label: 'Bilingual', amharic: 'ሁለት ቋንቋ' }
            ].map((language) => (
              <button
                key={language.id}
                onClick={() => setSelectedLanguage(language.id as any)}
                className={`px-4 py-2 rounded-xl font-bold transition-colors ${
                  selectedLanguage === language.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <span className="font-abyssinica text-sm">{language.amharic}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Books Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBooks.map((book) => (
            <div
              key={book.id}
              className={`${cardColor} rounded-2xl p-6 border-2 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-105`}
              onClick={() => openBookReader(book)}
            >
              <div className="text-center mb-4">
                <div className="text-6xl mb-4">{book.cover}</div>
                <h3 className={`text-xl font-bold ${textColor} mb-2 font-abyssinica`}>
                  {book.titleAmharic}
                </h3>
                <p className={`text-lg ${textColor} opacity-80 mb-2`}>
                  {book.title}
                </p>
                <p className={`text-sm ${textColor} opacity-70 mb-4`}>
                  by {book.author}
                </p>
              </div>

              {/* Book Features */}
              <div className="flex items-center justify-center space-x-4 mb-4">
                {book.hasAudio && (
                  <div className="flex items-center space-x-1 text-green-600">
                    <Volume2 className="w-4 h-4" />
                    <span className="text-xs">Audio</span>
                  </div>
                )}
                {book.hasIllustrations && (
                  <div className="flex items-center space-x-1 text-blue-600">
                    <Eye className="w-4 h-4" />
                    <span className="text-xs">Illustrated</span>
                  </div>
                )}
                {book.isDownloaded && (
                  <div className="flex items-center space-x-1 text-purple-600">
                    <BookOpen className="w-4 h-4" />
                    <span className="text-xs">Downloaded</span>
                  </div>
                )}
              </div>

              {/* Progress Bar */}
              {book.progress > 0 && (
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className={`${textColor} opacity-70`}>Reading Progress</span>
                    <span className={`${textColor} opacity-70`}>{book.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${book.progress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Book Info */}
              <div className="flex items-center justify-between text-sm">
                <div className={`px-2 py-1 rounded-full text-xs font-bold ${
                  book.readingLevel === 'beginner' ? 'bg-green-100 text-green-800' :
                  book.readingLevel === 'intermediate' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {book.readingLevel}
                </div>
                <span className={`${textColor} opacity-70`}>{book.pages} pages</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};