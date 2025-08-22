import React, { useState } from 'react';
import { SpeakerIcon } from '../icons/CustomIcons';
import { BookOpen, CheckCircle, ArrowRight } from 'lucide-react';

interface TreeReadingLessonProps {
  isHighContrast: boolean;
  isTTSEnabled: boolean;
  onReadingComplete: () => void;
}

interface TreeInfo {
  id: string;
  name: string;
  nameAmharic: string;
  scientificName: string;
  description: string;
  descriptionAmharic: string;
  image: string;
  habitat: string;
  uses: string[];
  culturalSignificance: string;
  conservationStatus: string;
  funFacts: string[];
}

export const TreeReadingLesson: React.FC<TreeReadingLessonProps> = ({
  isHighContrast,
  isTTSEnabled,
  onReadingComplete
}) => {
  const [currentTreeIndex, setCurrentTreeIndex] = useState(0);
  const [readingSections, setReadingSections] = useState<boolean[]>([false, false, false, false]);
  const [lessonCompleted, setLessonCompleted] = useState(false);

  const cardColor = isHighContrast ? 'bg-gray-800 border-white' : 'bg-white border-green-200';
  const textColor = isHighContrast ? 'text-white' : 'text-gray-800';

  const trees: TreeInfo[] = [
    {
      id: 'wanza',
      name: 'Wanza Tree',
      nameAmharic: 'ዋንዛ ዛፍ',
      scientificName: 'Cordia africana',
      description: 'The Wanza tree is one of Ethiopia\'s most valuable indigenous trees, known for its excellent timber quality and cultural importance.',
      descriptionAmharic: 'ዋንዛ ዛፍ በኢትዮጵያ ውስጥ ካሉት በጣም ጠቃሚ ተወላጅ ዛፎች አንዱ ሲሆን በጥሩ የእንጨት ጥራቱ እና ባህላዊ አስፈላጊነቱ ይታወቃል።',
      image: '🌳',
      habitat: 'Highland areas between 1,500-2,500 meters above sea level',
      uses: [
        'Traditional furniture making',
        'Construction timber',
        'Medicinal bark for treating wounds',
        'Shade tree in coffee plantations'
      ],
      culturalSignificance: 'In Ethiopian culture, Wanza wood is highly prized for making traditional furniture and household items. It\'s considered a symbol of durability and strength.',
      conservationStatus: 'Vulnerable due to over-harvesting',
      funFacts: [
        'Wanza wood is naturally resistant to termites',
        'The tree can live for over 100 years',
        'Its white flowers bloom during the dry season'
      ]
    },
    {
      id: 'koso',
      name: 'Koso Tree',
      nameAmharic: 'ኮሶ ዛፍ',
      scientificName: 'Hagenia abyssinica',
      description: 'The Koso tree is endemic to Ethiopian highlands and has been used for centuries in traditional medicine.',
      descriptionAmharic: 'ኮሶ ዛፍ በኢትዮጵያ ተራሮች ላይ ብቻ የሚበቅል ሲሆን ለዘመናት በባህላዊ ሕክምና ውስጥ ጥቅም ላይ ውሏል።',
      image: '🌲',
      habitat: 'High altitude forests above 2,000 meters',
      uses: [
        'Traditional medicine for parasites',
        'Ceremonial purposes',
        'Timber for construction',
        'Soil conservation'
      ],
      culturalSignificance: 'Koso is considered sacred in Ethiopian Orthodox tradition and is used in religious ceremonies. The dried flowers are a traditional remedy.',
      conservationStatus: 'Near threatened due to deforestation',
      funFacts: [
        'Only female trees produce the medicinal flowers',
        'The tree can grow up to 30 meters tall',
        'Red flowers appear in large clusters'
      ]
    },
    {
      id: 'juniper',
      name: 'Ethiopian Juniper',
      nameAmharic: 'ትድ ዛፍ',
      scientificName: 'Juniperus procera',
      description: 'The Ethiopian Juniper is a majestic evergreen tree that forms the backbone of Ethiopia\'s highland forests.',
      descriptionAmharic: 'የኢትዮጵያ ትድ ዛፍ የኢትዮጵያን የተራራ ደኖች አከርካሪ የሚሆን ግርማ ሞገስ ያለው ዘመን ሁሉ አረንጓዴ የሆነ ዛፍ ነው።',
      image: '🌲',
      habitat: 'Mountain slopes and plateaus above 1,800 meters',
      uses: [
        'High-quality construction timber',
        'Traditional church construction',
        'Pencil manufacturing',
        'Essential oil production'
      ],
      culturalSignificance: 'Juniper wood is traditionally used to build Ethiopian Orthodox churches and is considered blessed wood.',
      conservationStatus: 'Endangered due to extensive logging',
      funFacts: [
        'Can live for over 500 years',
        'Wood has a pleasant cedar-like aroma',
        'Berries are used to flavor traditional drinks'
      ]
    }
  ];

  const speakText = (text: string) => {
    if (isTTSEnabled && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'am-ET';
      speechSynthesis.speak(utterance);
    }
  };

  const markSectionAsRead = (sectionIndex: number) => {
    const newReadingSections = [...readingSections];
    newReadingSections[sectionIndex] = true;
    setReadingSections(newReadingSections);

    // Check if all sections are read
    if (newReadingSections.every(section => section)) {
      setLessonCompleted(true);
      speakText('Excellent! You have completed the reading lesson about Ethiopian trees.');
    }
  };

  const currentTree = trees[currentTreeIndex];
  const allSectionsRead = readingSections.every(section => section);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className={`${cardColor} rounded-2xl p-6 border-2 shadow-lg mb-6`}>
        <div className="flex items-center justify-between mb-4">
          <h2 className={`text-2xl font-bold ${textColor} font-abyssinica`}>
            የዛፍ ንባብ ትምህርት (Tree Reading Lesson)
          </h2>
          <button
            onClick={() => speakText('Learn about Ethiopian trees through detailed reading. Complete all sections to proceed.')}
            className="p-2 rounded-full bg-green-100 hover:bg-green-200 transition-colors"
          >
            <SpeakerIcon className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex items-center space-x-4 mb-4">
          <BookOpen className="w-6 h-6 text-blue-500" />
          <p className={`text-lg ${textColor} opacity-80`}>
            Read about Ethiopian trees to deepen your knowledge
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="flex items-center space-x-2">
          <span className={`text-sm ${textColor} opacity-70`}>Reading Progress:</span>
          {readingSections.map((isRead, index) => (
            <div
              key={index}
              className={`w-4 h-4 rounded-full ${
                isRead ? 'bg-green-500' : 'bg-gray-300'
              }`}
            />
          ))}
          <span className={`text-sm ${textColor} opacity-70 ml-2`}>
            {readingSections.filter(Boolean).length}/{readingSections.length}
          </span>
        </div>
      </div>

      {/* Tree Selection */}
      <div className="flex space-x-4 mb-6 overflow-x-auto">
        {trees.map((tree, index) => (
          <button
            key={tree.id}
            onClick={() => setCurrentTreeIndex(index)}
            className={`flex-shrink-0 px-6 py-3 rounded-xl font-bold transition-colors ${
              currentTreeIndex === index
                ? 'bg-green-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            <div className="text-2xl mb-1">{tree.image}</div>
            <div className="text-sm font-abyssinica">{tree.nameAmharic}</div>
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div className={`${cardColor} rounded-2xl p-8 border-2 shadow-lg mb-6`}>
        <div className="text-center mb-8">
          <div className="text-8xl mb-4">{currentTree.image}</div>
          <h3 className={`text-3xl font-bold ${textColor} mb-2 font-abyssinica`}>
            {currentTree.nameAmharic}
          </h3>
          <p className={`text-2xl ${textColor} opacity-80 mb-2`}>
            {currentTree.name}
          </p>
          <p className={`text-lg ${textColor} opacity-70 italic`}>
            {currentTree.scientificName}
          </p>
        </div>

        {/* Reading Sections */}
        <div className="space-y-6">
          {/* Section 1: Description */}
          <div className={`p-6 rounded-xl border-2 ${readingSections[0] ? 'border-green-500 bg-green-50' : 'border-gray-300'}`}>
            <div className="flex items-center justify-between mb-4">
              <h4 className={`text-xl font-bold ${textColor} font-abyssinica`}>
                መግለጫ (Description)
              </h4>
              {!readingSections[0] && (
                <button
                  onClick={() => markSectionAsRead(0)}
                  className="px-4 py-2 rounded-lg bg-blue-500 text-white font-bold hover:bg-blue-600 transition-colors"
                >
                  Mark as Read
                </button>
              )}
              {readingSections[0] && (
                <CheckCircle className="w-6 h-6 text-green-500" />
              )}
            </div>
            <p className={`text-lg ${textColor} mb-4 font-abyssinica leading-relaxed`}>
              {currentTree.descriptionAmharic}
            </p>
            <p className={`text-lg ${textColor} leading-relaxed`}>
              {currentTree.description}
            </p>
            <button
              onClick={() => speakText(currentTree.descriptionAmharic)}
              className="mt-4 p-2 rounded-full bg-blue-100 hover:bg-blue-200 transition-colors"
            >
              <SpeakerIcon className="w-4 h-4" />
            </button>
          </div>

          {/* Section 2: Habitat */}
          <div className={`p-6 rounded-xl border-2 ${readingSections[1] ? 'border-green-500 bg-green-50' : 'border-gray-300'}`}>
            <div className="flex items-center justify-between mb-4">
              <h4 className={`text-xl font-bold ${textColor} font-abyssinica`}>
                መኖሪያ (Habitat)
              </h4>
              {!readingSections[1] && (
                <button
                  onClick={() => markSectionAsRead(1)}
                  className="px-4 py-2 rounded-lg bg-blue-500 text-white font-bold hover:bg-blue-600 transition-colors"
                >
                  Mark as Read
                </button>
              )}
              {readingSections[1] && (
                <CheckCircle className="w-6 h-6 text-green-500" />
              )}
            </div>
            <p className={`text-lg ${textColor} leading-relaxed`}>
              <strong>Natural Habitat:</strong> {currentTree.habitat}
            </p>
          </div>

          {/* Section 3: Uses */}
          <div className={`p-6 rounded-xl border-2 ${readingSections[2] ? 'border-green-500 bg-green-50' : 'border-gray-300'}`}>
            <div className="flex items-center justify-between mb-4">
              <h4 className={`text-xl font-bold ${textColor} font-abyssinica`}>
                አጠቃቀሞች (Uses)
              </h4>
              {!readingSections[2] && (
                <button
                  onClick={() => markSectionAsRead(2)}
                  className="px-4 py-2 rounded-lg bg-blue-500 text-white font-bold hover:bg-blue-600 transition-colors"
                >
                  Mark as Read
                </button>
              )}
              {readingSections[2] && (
                <CheckCircle className="w-6 h-6 text-green-500" />
              )}
            </div>
            <ul className="space-y-2">
              {currentTree.uses.map((use, index) => (
                <li key={index} className={`flex items-start space-x-2 ${textColor}`}>
                  <span className="text-green-500 font-bold">•</span>
                  <span className="text-lg">{use}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 4: Cultural Significance */}
          <div className={`p-6 rounded-xl border-2 ${readingSections[3] ? 'border-green-500 bg-green-50' : 'border-gray-300'}`}>
            <div className="flex items-center justify-between mb-4">
              <h4 className={`text-xl font-bold ${textColor} font-abyssinica`}>
                ባህላዊ ጠቀሜታ (Cultural Significance)
              </h4>
              {!readingSections[3] && (
                <button
                  onClick={() => markSectionAsRead(3)}
                  className="px-4 py-2 rounded-lg bg-blue-500 text-white font-bold hover:bg-blue-600 transition-colors"
                >
                  Mark as Read
                </button>
              )}
              {readingSections[3] && (
                <CheckCircle className="w-6 h-6 text-green-500" />
              )}
            </div>
            <p className={`text-lg ${textColor} leading-relaxed mb-4`}>
              {currentTree.culturalSignificance}
            </p>
            
            <div className="bg-yellow-50 rounded-lg p-4">
              <h5 className="font-bold text-yellow-800 mb-2">Fun Facts:</h5>
              <ul className="space-y-1">
                {currentTree.funFacts.map((fact, index) => (
                  <li key={index} className="text-yellow-700 text-sm">
                    • {fact}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Completion Section */}
      {lessonCompleted && (
        <div className={`${cardColor} rounded-2xl p-8 border-2 shadow-lg text-center`}>
          <div className="text-6xl mb-4">🎓</div>
          <h3 className={`text-2xl font-bold ${textColor} font-abyssinica mb-4`}>
            ንባብ ትምህርት ተጠናቅቋል! (Reading Lesson Completed!)
          </h3>
          <p className={`text-lg ${textColor} opacity-80 mb-6`}>
            Excellent work! You've learned about Ethiopian trees through detailed reading. 
            Now you're ready to test your knowledge with a science quiz.
          </p>
          
          <button
            onClick={onReadingComplete}
            className="px-8 py-4 rounded-xl bg-green-500 text-white font-bold hover:bg-green-600 transition-colors flex items-center space-x-2 mx-auto"
          >
            <span>🔬</span>
            <span>Take Science Quiz</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Progress Reminder */}
      {!allSectionsRead && (
        <div className={`${cardColor} rounded-2xl p-6 border-2 shadow-lg text-center`}>
          <div className="text-4xl mb-4">📖</div>
          <p className={`text-lg ${textColor} opacity-80`}>
            Complete all reading sections to proceed to the quiz.
            {readingSections.filter(Boolean).length > 0 && (
              <span className="block mt-2 text-green-600 font-bold">
                Great progress! {readingSections.filter(Boolean).length} of {readingSections.length} sections completed.
              </span>
            )}
          </p>
        </div>
      )}
    </div>
  );
};