"use client";

import React, { useState, useEffect } from 'react';
import { Brain} from 'lucide-react';
import Link from 'next/link';


export default function RetentionAIHome() {
  const [currentText, setCurrentText] = useState(0);
  
  const rotatingTexts = [
    "Predict Employee Turnover",
    "Optimize Team Performance",
    "Unlock Workforce Insights",
    "Transform HR Analytics"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % rotatingTexts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-pink-900 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold text-white">MaribenRETAI</span>
        </div>
       
        <button className="md:hidden text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-center">
        {/* Left Content */}
        <div className="space-y-6">
          <div className="space-y-4">
            
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              <span className="block">Retention<span className="text-purple-300">AI</span></span>
              
            </h1>
          </div>
          
          <p className="text-gray-300 text-lg leading-relaxed max-w-xl">
            A HR analytics platform combining supervised machine learning and generative AI 
            to help you understand, predict, and optimize your workforce retention strategies.
          </p>

          <Link href="/login" className="group relative px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-full text-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50 inline-block">
            <span className="relative z-10 flex items-center space-x-2">
              <span className="text-white">Get Started</span>
              <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </Link>

        
        </div>

        {/* Right Content - Illustration */}
        <div className="relative hidden md:block">
          <div className="relative w-full h-[500px]">
            {/* Brain illustration */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                {/* Glowing brain */}
                <svg viewBox="0 0 200 200" className="w-96 h-96 drop-shadow-2xl">
                  <defs>
                    <linearGradient id="brainGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{stopColor: '#a855f7', stopOpacity: 1}} />
                      <stop offset="100%" style={{stopColor: '#ec4899', stopOpacity: 1}} />
                    </linearGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                      <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>
                  </defs>
                  
                  {/* Brain outline */}
                  <path d="M100,40 Q120,35 130,50 Q140,40 150,55 Q160,50 165,65 Q170,75 168,90 Q170,105 165,120 Q160,135 150,140 Q140,145 130,140 Q125,155 115,160 Q105,165 100,163 Q95,165 85,160 Q75,155 70,140 Q60,145 50,140 Q40,135 35,120 Q30,105 32,90 Q30,75 35,65 Q40,50 50,55 Q60,40 70,50 Q80,35 100,40 Z" 
                        fill="none" 
                        stroke="url(#brainGradient)" 
                        strokeWidth="3"
                        filter="url(#glow)"
                        className="animate-pulse"/>
                  
                  {/* Circuit patterns */}
                  <g stroke="url(#brainGradient)" strokeWidth="2" fill="none" opacity="0.6">
                    <path d="M70,70 L90,80 L85,100" className="animate-pulse" style={{animationDelay: '0.2s'}}/>
                    <path d="M130,70 L110,80 L115,100" className="animate-pulse" style={{animationDelay: '0.4s'}}/>
                    <path d="M100,100 L100,120" className="animate-pulse" style={{animationDelay: '0.6s'}}/>
                    <path d="M80,110 L90,115 L85,130" className="animate-pulse" style={{animationDelay: '0.8s'}}/>
                    <path d="M120,110 L110,115 L115,130" className="animate-pulse" style={{animationDelay: '1s'}}/>
                  </g>
                  
                  {/* Neural nodes */}
                  <circle cx="70" cy="70" r="6" fill="#ec4899" className="animate-pulse" style={{animationDelay: '0.2s'}}/>
                  <circle cx="130" cy="70" r="6" fill="#a855f7" className="animate-pulse" style={{animationDelay: '0.4s'}}/>
                  <circle cx="100" cy="100" r="8" fill="#ec4899" className="animate-pulse" style={{animationDelay: '0.6s'}}/>
                  <circle cx="80" cy="130" r="6" fill="#a855f7" className="animate-pulse" style={{animationDelay: '0.8s'}}/>
                  <circle cx="120" cy="130" r="6" fill="#ec4899" className="animate-pulse" style={{animationDelay: '1s'}}/>
                </svg>

                {/* Floating data points */}
                <div className="absolute top-10 left-0 w-16 h-16 bg-purple-500/20 backdrop-blur-sm rounded-lg p-2 animate-bounce" style={{animationDuration: '3s'}}>
                  <div className="text-xs text-purple-200 font-mono">DL</div>
                </div>
                <div className="absolute top-32 right-0 w-16 h-16 bg-pink-500/20 backdrop-blur-sm rounded-lg p-2 animate-bounce" style={{animationDuration: '3.5s', animationDelay: '0.5s'}}>
                  <div className="text-xs text-pink-200 font-mono">AI</div>
                </div>
                <div className="absolute bottom-10 left-10 w-16 h-16 bg-purple-500/20 backdrop-blur-sm rounded-lg p-2 animate-bounce" style={{animationDuration: '4s', animationDelay: '1s'}}>
                  <div className="text-xs text-purple-200 font-mono">ML</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500"></div>
    </div>
  );
}
