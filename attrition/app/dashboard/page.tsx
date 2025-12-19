"use client";
import React, { useState } from "react";
import { LogOut, UserPlus, Search, Database } from "lucide-react";

/* ======================
   EMPLOYEE FORM
====================== */
const EmployeeForm = () => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // --- NOUVELLE RUBRIQUE : ETAT DU FORMULAIRE ---
  const [formData, setFormData] = useState({
    age: "",
    department: "Sales",
    job_role: "",
    gender: "Male",
    marital_status: "Single",
    monthly_income: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  // ----------------------------------------------

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1️⃣ créer employé avec les vraies données du formulaire
      const employeeResponse = await fetch("http://localhost:8000/employees", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          age: parseInt(formData.age),
          department: formData.department,
          job_role: formData.job_role,
          gender: formData.gender,
          marital_status: formData.marital_status,
          monthly_income: parseInt(formData.monthly_income),
        }),
      });

      if (!employeeResponse.ok) {
        throw new Error("Erreur création employé");
      }

      const employeeData = await employeeResponse.json();

      // 2️⃣ lancer prédiction
      const predictionResponse = await fetch(
        "http://localhost:8000/prediction",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            employee_id: employeeData.id,
          }),
        }
      );

      const predictionData = await predictionResponse.json();
      setResult(predictionData);
    } catch (error) {
      console.error("Erreur:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border p-8">
      <h2 className="text-2xl font-semibold mb-6">
        Ajouter un profil pour analyse
      </h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <label>Âge</label>
          <input 
            type="number" 
            name="age"
            value={formData.age}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg" 
            required
          />
        </div>

        <div className="space-y-2">
          <label>Département</label>
          <select 
            name="department"
            value={formData.department}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg"
          >
            <option value="Sales">Sales</option>
            <option value="Research & Development">Research & Development</option>
            <option value="Human Resources">Human Resources</option>
          </select>
        </div>

        <div className="space-y-2">
          <label>Rôle (Job Role)</label>
          <input 
            type="text" 
            name="job_role"
            value={formData.job_role}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg" 
            required
          />
        </div>

        <div className="space-y-2">
          <label>Genre</label>
          <select 
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg"
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>

        <div className="space-y-2">
          <label>État Civil</label>
          <select 
            name="marital_status"
            value={formData.marital_status}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg"
          >
            <option value="Single">Single</option>
            <option value="Married">Married</option>
            <option value="Divorced">Divorced</option>
          </select>
        </div>

        <div className="space-y-2">
          <label>Salaire Mensuel</label>
          <input 
            type="number" 
            name="monthly_income"
            value={formData.monthly_income}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg" 
            required
          />
        </div>

        <div className="md:col-span-3 pt-6">
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors"
          >
            {loading ? "Analyse en cours..." : "Générer Plan de Rétention via Gemini"}
          </button>
        </div>
      </form>

      {result && (
        <div className="mt-6 bg-blue-50 p-4 rounded-xl border border-blue-100">
          <p className="font-bold text-blue-700">
            Probabilité de départ : {result.probability}
          </p>
          <p className="mt-2 text-gray-700">
            {result.recommendation || "Analyse reçue"}
          </p>
        </div>
      )}
    </div>
  );
};

/* ======================
   EMPLOYEE SEARCH (Inchangé)
====================== */
const EmployeeSearch = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [result, setResult] = useState(null);

  const handleSearch = async () => {
    try {
      const res = await fetch(`http://localhost:8000/prediction?id=${employeeId}`);
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error("Erreur fetch:", err);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl shadow-sm border p-8">
        <h2 className="text-2xl font-semibold mb-4 text-center">
          Rechercher un employé
        </h2>

        <div className="flex gap-2">
          <input
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
            placeholder="Entrez ID Employé..."
            className="flex-1 p-3 border rounded-xl"
          />
          <button
            onClick={handleSearch}
            className="bg-gray-800 text-white px-6 py-3 rounded-xl"
          >
            Analyser
          </button>
        </div>
      </div>

      {result && (
        <div className="bg-white rounded-2xl shadow-sm border p-8">
          <p className="text-sm text-gray-400">ID Employé: #{employeeId}</p>
          <div className="mt-4 bg-green-100 text-green-700 px-3 py-1 rounded-full w-fit">
            Probabilité: {result.probability}
          </div>
          <p className="mt-4 bg-blue-50 p-4 rounded-lg">
            {result.recommendation}
          </p>
        </div>
      )}
    </div>
  );
};

/* ======================
   DASHBOARD (Inchangé)
====================== */
const RHDashboard = () => {
  const [activeTab, setActiveTab] = useState("input");

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      <header className="bg-white border-b px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Database className="text-blue-600" />
          <h1 className="font-bold text-xl">HR Analytics Pro</h1>
        </div>
        <button className="text-gray-500 hover:text-red-500 transition-colors">
          <LogOut size={20} />
        </button>
      </header>

      <div className="flex flex-1">
        <nav className="w-64 bg-white border-r p-6 flex flex-col gap-4">
          <button 
            onClick={() => setActiveTab("input")}
            className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${activeTab === 'input' ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'}`}
          >
            <UserPlus size={20} /> Saisie Employé
          </button>
          <button 
            onClick={() => setActiveTab("search")}
            className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${activeTab === 'search' ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'}`}
          >
            <Search size={20} /> Suivi Rétention
          </button>
        </nav>

        <main className="flex-1 p-8">
          {activeTab === "input" ? <EmployeeForm /> : <EmployeeSearch />}
        </main>
      </div>
    </div>
  );
};

export default RHDashboard;