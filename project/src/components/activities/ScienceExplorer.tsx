import React, { useState } from 'react';
import { SpeakerIcon } from '../icons/CustomIcons';
import { Camera, Scan } from 'lucide-react';

interface ScienceExplorerProps {
  isHighContrast: boolean;
  isTTSEnabled: boolean;
  onExplorationComplete: () => void;
}

export const ScienceExplorer: React.FC<ScienceExplorerProps> = ({
  isHighContrast,
  isTTSEnabled,
  onExplorationComplete
}) => {
  const [scanningMode, setScanningMode] = useState(false);
  const [discoveredTree, setDiscoveredTree] = useState<string | null>(null);
  
  const cardColor = isHighContrast ? 'bg-gray-800 border-white' : 'bg-white border-green-200';
  const textColor = isHighContrast ? 'text-white' : 'text-gray-800';

  const trees = [
    {
      id: 'wanza',
      name: 'ዋንዛ (Wanza)',
      englishName: 'Cordia africana',
      description: 'A traditional Ethiopian tree used for making furniture and tools.',
      image: '🌳',
      facts: [
        'Used to make traditional Ethiopian furniture',
        'Grows in highland areas',
        'Has white flowers',
        'Bark is used for traditional medicine'
      ]
    },
    {
      id: 'koso',
      name: 'ኮሶ (Koso)',
      englishName: 'Hagenia abyssinica',
      description: 'A medicinal tree native to Ethiopian highlands.',
      image: '🌲',
      facts: [
        'Traditional medicine for parasites',
        'Grows at high altitude',
        'Has red flowers',
        'Sacred in Ethiopian culture'
      ]
    },
    {
      id: 'eucalyptus',
      name: 'ባሕር ዛፍ (Eucalyptus)',
      englishName: 'Eucalyptus',
      description: 'Fast-growing tree introduced to Ethiopia.',
      image: '🌿',
      facts: [
        'Introduced from Australia',
        'Fast growing',
        'Used for construction',
        'Strong aromatic leaves'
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

  const startScanning = () => {
    setScanningMode(true);
    speakText('Point your camera at a tree to learn more about it');
    
    // Simulate tree detection after 3 seconds
    setTimeout(() => {
      const randomTree = trees[Math.floor(Math.random() * trees.length)];
      setDiscoveredTree(randomTree.id);
      setScanningMode(false);
      speakText(`Tree discovered: ${randomTree.name}`);
    }, 3000);
  };

  const selectedTree = trees.find(tree => tree.id === discoveredTree);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Instructions */}
      <div className={`${cardColor} rounded-2xl p-6 border-2 shadow-lg mb-6`}>
        <div className="flex items-center justify-between mb-4">
          <h2 className={`text-2xl font-bold ${textColor} font-abyssinica`}>
            የተፈጥሮ ፍለጋ (Nature Explorer)
          </h2>
          <button
            onClick={() => speakText('Use your camera to discover Ethiopian trees and learn about nature')}
            className="p-2 rounded-full bg-green-100 hover:bg-green-200 transition-colors"
          >
            <SpeakerIcon className="w-5 h-5" />
          </button>
        </div>
        <p className={`text-lg ${textColor} opacity-80`}>
          Discover Ethiopian trees using your camera!
        </p>
      </div>

      {/* Camera Interface */}
      <div className={`${cardColor} rounded-2xl p-8 border-2 shadow-lg mb-6`}>
        {!scanningMode && !discoveredTree && (
          <div className="text-center">
            <div className="text-8xl mb-6">📱</div>
            <h3 className={`text-2xl font-bold ${textColor} mb-4`}>
              Ready to Explore
            </h3>
            <p className={`text-lg ${textColor} opacity-80 mb-6`}>
              Point your camera at a tree to learn about it
            </p>
            <button
              onClick={startScanning}
              className="px-8 py-4 rounded-2xl bg-green-500 text-white font-bold text-xl hover:bg-green-600 transition-colors flex items-center space-x-3 mx-auto"
            >
              <Camera className="w-6 h-6" />
              <span>Start Scanning</span>
            </button>
          </div>
        )}

        {scanningMode && (
          <div className="text-center">
            <div className="relative">
              <div className="text-8xl mb-6">🔍</div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Scan className="w-16 h-16 text-blue-500 animate-pulse" />
              </div>
            </div>
            <h3 className={`text-2xl font-bold ${textColor} mb-4`}>
              Scanning...
            </h3>
            <p className={`text-lg ${textColor} opacity-80`}>
              Looking for trees in your environment
            </p>
            <div className="mt-6 flex justify-center">
              <div className="animate-pulse flex space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              </div>
            </div>
          </div>
        )}

        {discoveredTree && selectedTree && (
          <div className="space-y-6">
            <div className="text-center">
              <div className="text-8xl mb-4">{selectedTree.image}</div>
              <h3 className={`text-3xl font-bold ${textColor} mb-2 font-abyssinica`}>
                {selectedTree.name}
              </h3>
              <p className={`text-xl ${textColor} opacity-80 mb-4`}>
                {selectedTree.englishName}
              </p>
              <p className={`text-lg ${textColor} mb-6`}>
                {selectedTree.description}
              </p>
              <button
                onClick={() => speakText(`${selectedTree.name}. ${selectedTree.description}`)}
                className="px-6 py-3 rounded-xl bg-blue-500 text-white font-bold hover:bg-blue-600 transition-colors flex items-center space-x-2 mx-auto"
              >
                <SpeakerIcon className="w-5 h-5" />
                <span>Learn More</span>
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {selectedTree.facts.map((fact, index) => (
                <div
                  key={index}
                  className="p-4 bg-green-50 rounded-lg cursor-pointer hover:bg-green-100 transition-colors"
                  onClick={() => speakText(fact)}
                >
                  <div className="flex items-start space-x-3">
                    <div className="text-2xl">🌱</div>
                    <p className={`text-sm ${textColor}`}>
                      {fact}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="text-center">
              <button
                onClick={() => {
                  setDiscoveredTree(null);
                  setScanningMode(false);
                }}
                className="px-6 py-3 rounded-xl bg-gray-500 text-white font-bold hover:bg-gray-600 transition-colors"
              >
                Scan Another Tree
              </button>
              
              <button
                onClick={onExplorationComplete}
                className="ml-4 px-8 py-4 rounded-xl bg-green-500 text-white font-bold hover:bg-green-600 transition-colors"
              >
                Continue to Reading Lesson
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};