import React, { useState } from 'react';
import { Student } from '../App';
import { ArrowLeft, Award, ShoppingCart } from 'lucide-react';
import { SpeakerIcon, CoffeeIcon } from './icons/CustomIcons';

interface RewardCenterProps {
  student: Student;
  onBackClick: () => void;
  isHighContrast: boolean;
  isTTSEnabled: boolean;
}

export const RewardCenter: React.FC<RewardCenterProps> = ({
  student,
  onBackClick,
  isHighContrast,
  isTTSEnabled
}) => {
  const [activeTab, setActiveTab] = useState<'badges' | 'store'>('badges');
  const [purchasedItems, setPurchasedItems] = useState<string[]>([]);
  
  const bgColor = isHighContrast ? 'bg-black' : 'bg-gradient-to-br from-green-50 to-yellow-50';
  const cardColor = isHighContrast ? 'bg-gray-800 border-white' : 'bg-white border-green-200';
  const textColor = isHighContrast ? 'text-white' : 'text-gray-800';

  const allBadges = [
    { id: 'math-explorer', name: 'Math Explorer', icon: '🧮', earned: true, description: 'Completed first math lesson' },
    { id: 'story-listener', name: 'Story Listener', icon: '📚', earned: true, description: 'Listened to Ethiopian folktales' },
    { id: 'science-scholar', name: 'Science Scholar', icon: '🔬', earned: true, description: 'Discovered 3 different trees' },
    { id: 'music-maker', name: 'Music Maker', icon: '🎵', earned: true, description: 'Played the virtual krar' },
    { id: 'team-player', name: 'Team Player', icon: '🤝', earned: true, description: 'Helped classmates learn' },
    { id: 'lucy-scholar', name: 'Lucy\'s Scholar', icon: '🦴', earned: false, description: 'Master of Ethiopian history' },
    { id: 'coffee-master', name: 'Coffee Master', icon: '☕', earned: false, description: 'Learned about Ethiopian coffee culture' },
    { id: 'cultural-keeper', name: 'Cultural Keeper', icon: '🏛️', earned: false, description: 'Preserved Ethiopian traditions' }
  ];

  const storeItems = [
    { id: 'habesha-dress', name: 'Habesha Kemis', icon: '👗', cost: 100, description: 'Traditional Ethiopian dress' },
    { id: 'gabi-cloak', name: 'Gabi Cloak', icon: '🧥', cost: 150, description: 'Warm traditional cloak' },
    { id: 'traditional-hat', name: 'Traditional Hat', icon: '👒', cost: 80, description: 'Ethiopian cultural headwear' },
    { id: 'necklace', name: 'Cultural Necklace', icon: '📿', cost: 120, description: 'Beautiful Ethiopian jewelry' },
    { id: 'dancing-shoes', name: 'Dancing Shoes', icon: '👠', cost: 90, description: 'For traditional Ethiopian dances' },
    { id: 'ceremonial-staff', name: 'Ceremonial Staff', icon: '🪄', cost: 200, description: 'Symbol of wisdom and leadership' }
  ];

  const speakText = (text: string) => {
    if (isTTSEnabled && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'am-ET';
      speechSynthesis.speak(utterance);
    }
  };

  const handlePurchase = (itemId: string, cost: number) => {
    if (student.coffeeBeans >= cost) {
      setPurchasedItems([...purchasedItems, itemId]);
      student.coffeeBeans -= cost;
      speakText('Item purchased! Gobez!');
    } else {
      speakText('Not enough coffee beans. Complete more activities!');
    }
  };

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
                የሽልማት ማዕከል (Reward Center)
              </h1>
              <p className={`text-lg ${textColor} opacity-60`}>
                {student.name}'s Achievements
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <CoffeeIcon className="w-6 h-6 text-amber-600" />
            <span className={`text-2xl font-bold ${textColor}`}>{student.coffeeBeans}</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-4 mb-8">
          <button
            onClick={() => setActiveTab('badges')}
            className={`px-6 py-3 rounded-xl font-bold transition-colors ${
              activeTab === 'badges'
                ? 'bg-green-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            <Award className="w-5 h-5 inline mr-2" />
            Badges
          </button>
          <button
            onClick={() => setActiveTab('store')}
            className={`px-6 py-3 rounded-xl font-bold transition-colors ${
              activeTab === 'store'
                ? 'bg-purple-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            <ShoppingCart className="w-5 h-5 inline mr-2" />
            Avatar Store
          </button>
        </div>

        {/* Content */}
        {activeTab === 'badges' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allBadges.map((badge) => (
              <div
                key={badge.id}
                className={`${cardColor} rounded-2xl p-6 border-2 shadow-lg ${
                  badge.earned ? 'border-green-500' : 'border-gray-300 opacity-50'
                }`}
              >
                <div className="text-center">
                  <div className="text-6xl mb-4">{badge.icon}</div>
                  <h3 className={`text-xl font-bold ${textColor} mb-2`}>
                    {badge.name}
                  </h3>
                  <p className={`text-sm ${textColor} opacity-70 mb-4`}>
                    {badge.description}
                  </p>
                  {badge.earned && (
                    <div className="flex items-center justify-center space-x-2">
                      <Award className="w-5 h-5 text-green-500" />
                      <span className="text-green-500 font-bold">Earned!</span>
                      <button
                        onClick={() => speakText(`${badge.name}: ${badge.description}`)}
                        className="p-1 rounded-full bg-green-100 hover:bg-green-200 transition-colors"
                      >
                        <SpeakerIcon className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                  {!badge.earned && (
                    <div className="text-gray-500 font-bold">
                      Keep Learning!
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'store' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {storeItems.map((item) => {
              const isPurchased = purchasedItems.includes(item.id);
              const canAfford = student.coffeeBeans >= item.cost;
              
              return (
                <div
                  key={item.id}
                  className={`${cardColor} rounded-2xl p-6 border-2 shadow-lg ${
                    isPurchased ? 'border-green-500' : ''
                  }`}
                >
                  <div className="text-center">
                    <div className="text-6xl mb-4">{item.icon}</div>
                    <h3 className={`text-xl font-bold ${textColor} mb-2`}>
                      {item.name}
                    </h3>
                    <p className={`text-sm ${textColor} opacity-70 mb-4`}>
                      {item.description}
                    </p>
                    <div className="flex items-center justify-center space-x-2 mb-4">
                      <CoffeeIcon className="w-5 h-5 text-amber-600" />
                      <span className={`font-bold ${textColor}`}>{item.cost}</span>
                    </div>
                    {isPurchased ? (
                      <div className="text-green-500 font-bold">
                        Owned!
                      </div>
                    ) : (
                      <button
                        onClick={() => handlePurchase(item.id, item.cost)}
                        disabled={!canAfford}
                        className={`px-6 py-3 rounded-xl font-bold transition-colors ${
                          canAfford
                            ? 'bg-purple-500 text-white hover:bg-purple-600'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        {canAfford ? 'Purchase' : 'Not Enough Beans'}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};