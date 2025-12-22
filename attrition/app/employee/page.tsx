"use client";

import React, { useState } from 'react';
import { Brain, User, Briefcase, TrendingUp, Save, ArrowLeft } from 'lucide-react';

export default function AddEmployeePage() {
  const [formData, setFormData] = useState({
    Age: '',
    BusinessTravel: 'Travel_Rarely',
    Department: 'Sales',
    Education: '3',
    EducationField: 'Life Sciences',
    EnvironmentSatisfaction: '3',
    Gender: 'Male',
    JobInvolvement: '3',
    JobLevel: '2',
    JobRole: 'Sales Executive',
    JobSatisfaction: '3',
    MaritalStatus: 'Single',
    MonthlyIncome: '',
    Over18: 'Y',
    OverTime: 'No',
    PerformanceRating: '3',
    RelationshipSatisfaction: '3',
    StockOptionLevel: '1',
    TotalWorkingYears: '',
    WorkLifeBalance: '3',
    YearsAtCompany: '',
    YearsInCurrentRole: '',
    YearsWithCurrManager: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);

    try {
      // Convertir les champs numériques
      const payload = {
        Age: parseInt(formData.Age),
        BusinessTravel: formData.BusinessTravel,
        Department: formData.Department,
        Education: parseInt(formData.Education),
        EducationField: formData.EducationField,
        EnvironmentSatisfaction: parseInt(formData.EnvironmentSatisfaction),
        Gender: formData.Gender,
        JobInvolvement: parseInt(formData.JobInvolvement),
        JobLevel: parseInt(formData.JobLevel),
        JobRole: formData.JobRole,
        JobSatisfaction: parseInt(formData.JobSatisfaction),
        MaritalStatus: formData.MaritalStatus,
        MonthlyIncome: parseInt(formData.MonthlyIncome),
        Over18: formData.Over18,
        OverTime: formData.OverTime,
        PerformanceRating: parseInt(formData.PerformanceRating),
        RelationshipSatisfaction: parseInt(formData.RelationshipSatisfaction),
        StockOptionLevel: parseInt(formData.StockOptionLevel),
        TotalWorkingYears: parseInt(formData.TotalWorkingYears),
        WorkLifeBalance: parseInt(formData.WorkLifeBalance),
        YearsAtCompany: parseInt(formData.YearsAtCompany),
        YearsInCurrentRole: parseInt(formData.YearsInCurrentRole),
        YearsWithCurrManager: parseInt(formData.YearsWithCurrManager)
      };

      const response = await fetch('/employees', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        setShowSuccess(true);
        setTimeout(() => {
          setShowSuccess(false);
        }, 3000);
      }
    } catch (error) {
      console.error('Erreur lors de l\'ajout:', error);
    } finally {
      setIsSubmitting(false);
    }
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
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Ajouter un <span className="text-purple-300">Employee</span>
          </h1>
        </div>

        {/* Success Message */}
        {showSuccess && (
          <div className="mb-6 p-4 bg-green-500/20 border border-green-500 rounded-lg backdrop-blur-sm">
            <p className="text-green-300 text-center font-semibold">✓ Employé ajouté avec succès!</p>
          </div>
        )}

        {/* Form Container */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 shadow-2xl">
          {/* Section: Informations Personnelles */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <User className="w-6 h-6 text-purple-400" />
              <h2 className="text-2xl font-bold text-white">Informations Personnelles</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Âge</label>
                <input
                  type="number"
                  name="Age"
                  value={formData.Age}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="Ex: 35"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Genre</label>
                <select
                  name="Gender"
                  value={formData.Gender}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="Male">Homme</option>
                  <option value="Female">Femme</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Statut Marital</label>
                <select
                  name="MaritalStatus"
                  value={formData.MaritalStatus}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="Single">Célibataire</option>
                  <option value="Married">Marié(e)</option>
                  <option value="Divorced">Divorcé(e)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section: Éducation */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <Briefcase className="w-6 h-6 text-pink-400" />
              <h2 className="text-2xl font-bold text-white">Éducation</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Niveau d'Éducation</label>
                <select
                  name="Education"
                  value={formData.Education}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="1">1 - Secondaire</option>
                  <option value="2">2 - Lycée</option>
                  <option value="3">3 - Licence</option>
                  <option value="4">4 - Master</option>
                  <option value="5">5 - Doctorat</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Domaine d'Éducation</label>
                <select
                  name="EducationField"
                  value={formData.EducationField}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="Life Sciences">Sciences de la vie</option>
                  <option value="Medical">Médical</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Technical Degree">Technique</option>
                  <option value="Other">Autre</option>
                  <option value="Human Resources">Ressources Humaines</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section: Poste */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <TrendingUp className="w-6 h-6 text-blue-400" />
              <h2 className="text-2xl font-bold text-white">Informations Professionnelles</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Département</label>
                <select
                  name="Department"
                  value={formData.Department}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="Sales">Ventes</option>
                  <option value="Research & Development">R&D</option>
                  <option value="Human Resources">RH</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Rôle</label>
                <select
                  name="JobRole"
                  value={formData.JobRole}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="Sales Executive">Commercial</option>
                  <option value="Research Scientist">Chercheur</option>
                  <option value="Laboratory Technician">Technicien Lab</option>
                  <option value="Manufacturing Director">Directeur Production</option>
                  <option value="Healthcare Representative">Représentant Santé</option>
                  <option value="Manager">Manager</option>
                  <option value="Sales Representative">Représentant Ventes</option>
                  <option value="Research Director">Directeur Recherche</option>
                  <option value="Human Resources">RH</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Niveau Poste</label>
                <select
                  name="JobLevel"
                  value={formData.JobLevel}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="1">1 - Junior</option>
                  <option value="2">2 - Intermédiaire</option>
                  <option value="3">3 - Senior</option>
                  <option value="4">4 - Lead</option>
                  <option value="5">5 - Directeur</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section: Rémunération & Bénéfices */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Rémunération & Bénéfices</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Revenu Mensuel (MAD)</label>
                <input
                  type="number"
                  name="MonthlyIncome"
                  value={formData.MonthlyIncome}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="Ex: 5000"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Stock Options</label>
                <select
                  name="StockOptionLevel"
                  value={formData.StockOptionLevel}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="0">0 - Aucune</option>
                  <option value="1">1 - Niveau 1</option>
                  <option value="2">2 - Niveau 2</option>
                  <option value="3">3 - Niveau 3</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Heures Supplémentaires</label>
                <select
                  name="OverTime"
                  value={formData.OverTime}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="No">Non</option>
                  <option value="Yes">Oui</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section: Expérience */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Expérience</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Années Totales</label>
                <input
                  type="number"
                  name="TotalWorkingYears"
                  value={formData.TotalWorkingYears}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="Ex: 10"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Années dans l'Entreprise</label>
                <input
                  type="number"
                  name="YearsAtCompany"
                  value={formData.YearsAtCompany}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="Ex: 5"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Années dans le Rôle</label>
                <input
                  type="number"
                  name="YearsInCurrentRole"
                  value={formData.YearsInCurrentRole}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="Ex: 2"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Années avec Manager</label>
                <input
                  type="number"
                  name="YearsWithCurrManager"
                  value={formData.YearsWithCurrManager}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="Ex: 2"
                />
              </div>
            </div>
          </div>

          {/* Section: Satisfaction & Performance */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Satisfaction & Performance</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Satisfaction Environnement (1-4)</label>
                <select
                  name="EnvironmentSatisfaction"
                  value={formData.EnvironmentSatisfaction}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="1">1 - Faible</option>
                  <option value="2">2 - Moyen</option>
                  <option value="3">3 - Élevé</option>
                  <option value="4">4 - Très Élevé</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Satisfaction Travail (1-4)</label>
                <select
                  name="JobSatisfaction"
                  value={formData.JobSatisfaction}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="1">1 - Faible</option>
                  <option value="2">2 - Moyen</option>
                  <option value="3">3 - Élevé</option>
                  <option value="4">4 - Très Élevé</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Satisfaction Relationnelle (1-4)</label>
                <select
                  name="RelationshipSatisfaction"
                  value={formData.RelationshipSatisfaction}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="1">1 - Faible</option>
                  <option value="2">2 - Moyen</option>
                  <option value="3">3 - Élevé</option>
                  <option value="4">4 - Très Élevé</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Équilibre Vie Pro/Perso (1-4)</label>
                <select
                  name="WorkLifeBalance"
                  value={formData.WorkLifeBalance}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="1">1 - Faible</option>
                  <option value="2">2 - Moyen</option>
                  <option value="3">3 - Bon</option>
                  <option value="4">4 - Excellent</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Implication Travail (1-4)</label>
                <select
                  name="JobInvolvement"
                  value={formData.JobInvolvement}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="1">1 - Faible</option>
                  <option value="2">2 - Moyen</option>
                  <option value="3">3 - Élevé</option>
                  <option value="4">4 - Très Élevé</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Évaluation Performance (3-4)</label>
                <select
                  name="PerformanceRating"
                  value={formData.PerformanceRating}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="3">3 - Excellent</option>
                  <option value="4">4 - Exceptionnel</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section: Déplacements */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Déplacements Professionnels</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Fréquence Déplacements</label>
                <select
                  name="BusinessTravel"
                  value={formData.BusinessTravel}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="Non-Travel">Aucun</option>
                  <option value="Travel_Rarely">Rarement</option>
                  <option value="Travel_Frequently">Fréquent</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Plus de 18 ans</label>
                <select
                  name="Over18"
                  value={formData.Over18}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="Y">Oui</option>
                  <option value="N">Non</option>
                </select>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center">
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="group relative px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-full text-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="relative z-10 flex items-center space-x-2">
                <Save className="w-5 h-5" />
                <span>{isSubmitting ? 'Enregistrement...' : 'Enregistrer l\'Employé'}</span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500"></div>
    </div>
  );
}