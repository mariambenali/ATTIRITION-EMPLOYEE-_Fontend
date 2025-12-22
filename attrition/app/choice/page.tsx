"use client";

import React from 'react';
import { Brain, UserPlus, TrendingUp, ArrowRight } from 'lucide-react';

export default function DashboardPage() {
  const handleNavigate = (path) => {
    // Pour Next.js, vous pouvez utiliser useRouter ou Link
    window.location.href = path;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-pink-900 overflow-hidden">
      {/* Animated background */}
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
      </nav>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        

        {/* Action Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Add Employee Card */}
          <div 
            onClick={() => handleNavigate('/employee')}
            className="group relative bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-white/15 hover:shadow-purple-500/30"
          >
            {/* Decorative gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            <div className="relative z-10">
              {/* Icon */}
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <UserPlus className="w-10 h-10 text-white" />
              </div>

              {/* Title */}
              <h2 className="text-3xl font-bold text-white mb-4">
                Add an Employee
              </h2>

              {/* Description */}
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                Register a new employee’s information in the system to track their profile and assess their risk of leaving.
              </p>

              {/* Features List */}
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-gray-200">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                  <span>Complete and intuitive form</span>
                </li>
                <li className="flex items-center text-gray-200">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                  <span>Detailed professional information</span>
                </li>
                <li className="flex items-center text-gray-200">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                  <span>Satisfaction and performance assessment</span>
                </li>
              </ul>

              {/* Action Button */}
              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <span className="text-purple-300 font-semibold">Get started</span>
                <ArrowRight className="w-6 h-6 text-purple-300 group-hover:translate-x-2 transition-transform duration-300" />
              </div>
            </div>

            {/* Hover Effect Border */}
            <div className="absolute inset-0 rounded-3xl border-2 border-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>

          {/* Prediction Card */}
          <div 
            onClick={() => handleNavigate('/prediction')}
            className="group relative bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-white/15 hover:shadow-pink-500/30"
          >
            {/* Decorative gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-purple-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            <div className="relative z-10">
              {/* Icon */}
              <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-purple-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <TrendingUp className="w-10 h-10 text-white" />
              </div>

              {/* Title */}
              <h2 className="text-3xl font-bold text-white mb-4">
                Make a Prediction
              </h2>

              {/* Description */}
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                Analyze an employee’s risk of leaving and receive personalized recommendations generated by our AI.
              </p>

              {/* Features List */}
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-gray-200">
                  <div className="w-2 h-2 bg-pink-400 rounded-full mr-3"></div>
                  <span>Real-time ML analysis</span>
                </li>
                <li className="flex items-center text-gray-200">
                  <div className="w-2 h-2 bg-pink-400 rounded-full mr-3"></div>
                  <span>Personalized retention plan</span>
                </li>
              </ul>

              {/* Action Button */}
              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <span className="text-pink-300 font-semibold">Analyser</span>
                <ArrowRight className="w-6 h-6 text-pink-300 group-hover:translate-x-2 transition-transform duration-300" />
              </div>
            </div>

            {/* Hover Effect Border */}
            <div className="absolute inset-0 rounded-3xl border-2 border-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 text-center">
            <div className="text-4xl font-bold text-purple-400 mb-2">AI</div>
            <div className="text-gray-300 text-sm">Artificial Intelligence</div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 text-center">
            <div className="text-4xl font-bold text-pink-400 mb-2">ML</div>
            <div className="text-gray-300 text-sm">Machine Learning</div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 text-center">
            <div className="text-4xl font-bold text-blue-400 mb-2">HR</div>
            <div className="text-gray-300 text-sm">Human Resources</div>
          </div>
        </div>
      </div>

      {/* Bottom decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500"></div>
    </div>
  );
}