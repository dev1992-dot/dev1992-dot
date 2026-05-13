'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';

export function FilmViewer() {
  const [currentScene, setCurrentScene] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const scenes = [
    {
      id: 1,
      title: 'Night Operations',
      image: '/images/film/scene-1.jpg',
      description: 'A dark forest. First contact. The scope reveals movement in the trees.',
    },
    {
      id: 2,
      title: 'Depth',
      image: '/images/film/scene-2.jpg',
      description: 'Descending deeper. The pressure increases. Visibility fades to green.',
    },
    {
      id: 3,
      title: 'Discovery',
      image: '/images/film/scene-3.jpg',
      description: 'Something emerges from below. A creature never catalogued before.',
    },
    {
      id: 4,
      title: 'Refuge',
      image: '/images/film/scene-4.jpg',
      description: 'The beach. A temporary sanctuary. But how long will it remain safe?',
    },
    {
      id: 5,
      title: 'Abandoned',
      image: '/images/film/scene-5.jpg',
      description: 'The compound lies silent. Golden hour casts long shadows across the wasteland.',
    },
    {
      id: 6,
      title: 'Submerged',
      image: '/images/film/scene-6.jpg',
      description: 'One final descent. Into the depths. Into the unknown.',
    },
  ];

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setTimeout(() => {
      if (currentScene < scenes.length - 1) {
        setCurrentScene(currentScene + 1);
      } else {
        setIsPlaying(false);
      }
    }, 4000);

    return () => clearTimeout(timer);
  }, [isPlaying, currentScene, scenes.length]);

  const handlePrevious = () => {
    setCurrentScene(Math.max(0, currentScene - 1));
    setIsPlaying(false);
  };

  const handleNext = () => {
    setCurrentScene(Math.min(scenes.length - 1, currentScene + 1));
    setIsPlaying(false);
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const scene = scenes[currentScene];

  return (
    <div className="w-full h-screen bg-black flex flex-col">
      {/* Main Film Display */}
      <div className="flex-1 relative overflow-hidden bg-black">
        <Image
          src={scene.image}
          alt={scene.title}
          fill
          className="object-cover"
          priority
          unoptimized
        />
        
        {/* VHS Scanlines Overlay */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-black/5 to-transparent opacity-20" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,.15) 0px, rgba(0,0,0,.15) 1px, transparent 1px, transparent 2px)',
          }}
        />

        {/* Scene Title and Description */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/80 to-transparent p-8">
          <h2 className="text-4xl font-bold text-white mb-2">{scene.title}</h2>
          <p className="text-xl text-gray-300 max-w-2xl">{scene.description}</p>
          <div className="mt-4 text-sm text-gray-400">
            Scene {currentScene + 1} of {scenes.length}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-black border-t border-gray-800 p-6">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          <div className="flex gap-4">
            <Button
              onClick={handlePrevious}
              disabled={currentScene === 0}
              className="bg-red-600 hover:bg-red-700 disabled:bg-gray-600"
              size="lg"
            >
              <SkipBack className="w-5 h-5" />
            </Button>

            <Button
              onClick={handlePlayPause}
              className="bg-red-600 hover:bg-red-700"
              size="lg"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </Button>

            <Button
              onClick={handleNext}
              disabled={currentScene === scenes.length - 1}
              className="bg-red-600 hover:bg-red-700 disabled:bg-gray-600"
              size="lg"
            >
              <SkipForward className="w-5 h-5" />
            </Button>
          </div>

          {/* Progress Bar */}
          <div className="flex-1 mx-8 h-1 bg-gray-700 rounded">
            <div
              className="h-full bg-red-600 rounded transition-all duration-300"
              style={{ width: `${((currentScene + 1) / scenes.length) * 100}%` }}
            />
          </div>

          {/* Time Display */}
          <div className="text-gray-400 text-sm font-mono">
            {currentScene + 1:02d} / {scenes.length:02d}
          </div>
        </div>
      </div>
    </div>
  );
}
