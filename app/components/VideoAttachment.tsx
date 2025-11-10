// components/VideoAttachment.tsx
"use client";

import { useState, useEffect } from 'react';

const VIDEO_URLS = [
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
];

export default function VideoAttachment() {
  const [currentVideo, setCurrentVideo] = useState<string>('');

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * VIDEO_URLS.length);
    // Trim whitespace in URLs (you had extra spaces!)
    setCurrentVideo(VIDEO_URLS[randomIndex].trim());
  }, []);

  return (
    <div className="w-full max-w-8xl mx-auto px-4">
      {currentVideo ? (
        <video
          src={currentVideo}
          controls
          autoPlay
          muted
          className="w-full h-[calc(100vh-60px)] rounded-xl shadow-lg bg-black object-cover"
          // Adjust `80px` to match your navbar height (e.g., 64px, 80px, 100px)
        >
          Your browser does not support the video tag.
        </video>
      ) : (
        <div className="w-full h-[calc(100vh-60px)] flex items-center justify-center bg-gray-200 rounded-xl">
          <p className="text-gray-500 text-lg">Loading video...</p>
        </div>
      )}
    </div>
  );
}