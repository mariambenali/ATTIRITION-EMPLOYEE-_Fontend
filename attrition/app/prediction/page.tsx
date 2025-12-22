"use client";

import React, { useState } from 'react';
import { Brain, Search, TrendingUp, AlertTriangle, CheckCircle, ArrowLeft, Lightbulb } from 'lucide-react';

export default function RetentionPredictionPage() {
  const [employeeId, setEmployeeId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [predictionData, setPredictionData] = useState(null);
  const [error, setError] = useState('');

  const handlePredict = async () => {
    if (!employeeId) {
      setError('Veuillez entrer un ID employé');
      return;
    }
  
    setIsLoading(true);
    setError('');
    setPredictionData(null);
  
    try {
      // ✅ Appel API avec l'URL complète du backend
      const response = await fetch('http://127.0.0.1:8000/prediction', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          employee_id: parseInt(employeeId)
        })
      });
  
      // ✅ Vérifier le content-type
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const text = await response.text();
        console.error('❌ HTML reçu:', text);
        throw new Error('Le serveur a renvoyé du HTML au lieu de JSON');
      }
  
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Employé non trouvé');
      }
  
      const data = await response.json();
      console.log('✅ Prédiction reçue:', data);
      
      // ✅ Si risque > 50%, appeler le plan de rétention
      if (data.churn_probability && data.churn_probability.probability > 0.5) {
        const planResponse = await fetch('http://127.0.0.1:8000/retention-plan', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            employee_id: parseInt(employeeId)
          })
        });
  
        if (planResponse.ok) {
          const planData = await planResponse.json();
          console.log('✅ Plan de rétention reçu:', planData);
          setPredictionData({
            ...data,
            retentionPlan: planData.RetentionPlan
          });
        } else {
          setPredictionData(data);
        }
      } else {
        setPredictionData(data);
      }
    } catch (err) {
      console.error('❌ Erreur:', err);
      setError(err.message || 'Erreur lors de la prédiction');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handlePredict();
    }
  };

  const getRiskLevel = (probability) => {
    if (probability >= 0.7) return { level: 'Critique', color: 'red', icon: AlertTriangle };
    if (probability >= 0.5) return { level: 'Élevé', color: 'orange', icon: AlertTriangle };
    if (probability >= 0.3) return { level: 'Modéré', color: 'yellow', icon: TrendingUp };
    return { level: 'Faible', color: 'green', icon: CheckCircle };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-pink-900 overflow-auto">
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
        <button className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
          <span>Retour</span>
        </button>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Employee <span className="text-purple-300">Retention Analysis</span>
          </h1>
          <p className="text-gray-300 text-lg">
            Predict employee attrition risk and receive personalized recommendations
          </p>
        </div>

        {/* Search Section */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 shadow-2xl mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-gray-300 mb-2 text-sm font-semibold">
                ID Employee
              </label>
              <input
                type="number"
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Enter the employee ID."
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors text-lg"
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={handlePredict}
                disabled={isLoading}
                className="group relative px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <Search className="w-5 h-5" />
                  <span>{isLoading ? 'Analyse...' : 'Analyser'}</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </button>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mt-4 p-4 bg-red-500/20 border border-red-500 rounded-lg backdrop-blur-sm">
              <p className="text-red-300 text-center">{error}</p>
            </div>
          )}
        </div>

        {/* Results Section */}
        {predictionData && predictionData.churn_probability && (
          <div className="space-y-6">
            {/* Probability Card */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 shadow-2xl">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-white mb-6">Analysis Result</h2>
                
                {/* Circular Progress */}
                <div className="relative inline-flex items-center justify-center mb-6">
                  <svg className="w-48 h-48 transform -rotate-90">
                    <circle
                      cx="96"
                      cy="96"
                      r="88"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="12"
                      fill="none"
                    />
                    <circle
                      cx="96"
                      cy="96"
                      r="88"
                      stroke="url(#gradient)"
                      strokeWidth="12"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 88}`}
                      strokeDashoffset={`${2 * Math.PI * 88 * (1 - predictionData.churn_probability.probability)}`}
                      strokeLinecap="round"
                      className="transition-all duration-1000 ease-out"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ec4899" />
                        <stop offset="100%" stopColor="#a855f7" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-5xl font-bold text-white">
                      {Math.round(predictionData.churn_probability.probability * 100)}%
                    </span>
                    <span className="text-gray-300 text-sm mt-1">Attrition Risk</span>
                  </div>
                </div>

                {/* Risk Level Badge */}
                <div className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-white/10 border border-white/20">
                  {(() => {
                    const risk = getRiskLevel(predictionData.churn_probability.probability);
                    const Icon = risk.icon;
                    const colorClasses = {
                      red: 'text-red-400',
                      orange: 'text-orange-400',
                      yellow: 'text-yellow-400',
                      green: 'text-green-400'
                    };
                    return (
                      <>
                        <Icon className={`w-6 h-6 ${colorClasses[risk.color]}`} />
                        <span className={`font-bold text-lg ${colorClasses[risk.color]}`}>
                          Risque {risk.level}
                        </span>
                      </>
                    );
                  })()}
                </div>
              </div>
            </div>

            {/* Retention Plan Card */}
            {predictionData.churn_probability.probability > 0.5 && predictionData.retentionPlan && (
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 shadow-2xl">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
                    <Lightbulb className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Retention Plan</h2>
                    <p className="text-gray-300 text-sm">Actions recommended</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {predictionData.retentionPlan.map((action, index) => (
                    <div 
                      key={index}
                      className="flex items-start space-x-4 p-4 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors"
                    >
                      <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center font-bold text-white">
                        {index + 1}
                      </div>
                      <p className="text-gray-200 leading-relaxed flex-1">
                        {action}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                  <p className="text-blue-300 text-sm text-center">
                    💡 These recommendations are personalized based on the employee’s profile.
                  </p>
                </div>
              </div>
            )}

            {/* Low Risk Message */}
            {predictionData.churn_probability.probability <= 0.5 && (
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 shadow-2xl">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Excellent !
                  </h3>
                  <p className="text-gray-300 text-lg">
                    Cet employé présente un faible risque de départ. Continuez à maintenir un environnement de travail positif et engageant.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-12 border border-white/20 shadow-2xl">
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-white text-lg">Analysis in progress…</p>
              <p className="text-gray-400 text-sm">Our AI evaluates the employee’s profile.</p>
            </div>
          </div>
        )}
      </div>

      {/* Bottom decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500"></div>
    </div>
  );
}