"use client";
import React, { useState } from "react";
import { LogOut, UserPlus, Search, Database } from "lucide-react";

/* ======================
   EMPLOYEE FORM
====================== */
const EmployeeForm = () => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1️⃣ créer employé
      const employeeResponse = await fetch("http://localhost:8000/employees", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          age: 35,
          department: "Sales",
          role: "Manager",
          gender: "Male",
          marital_status: "Single",
          monthly_income: 5000,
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
          <input type="number" className="w-full p-2 border rounded-lg" />
        </div>

        <div className="space-y-2">
          <label>Département</label>
          <select className="w-full p-2 border rounded-lg">
            <option>Sales</option>
            <option>Research & Development</option>
            <option>Human Resources</option>
          </select>
        </div>

        <div className="space-y-2">
          <label>Rôle</label>
          <input type="text" className="w-full p-2 border rounded-lg" />
        </div>

        <div className="md:col-span-3 pt-6">
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold"
          >
            {loading ? "Analyse en cours..." : "Générer Plan de Rétention via Gemini"}
          </button>
        </div>
      </form>

      {result && (
        <div className="mt-6 bg-blue-50 p-4 rounded-xl">
          <p className="font-bold text-blue-700">
            Probabilité : {result.probability}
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
   EMPLOYEE SEARCH
====================== */
const EmployeeSearch = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [result, setResult] = useState(null);

  const handleSearch = async () => {
    try {
      const res = await fetch(
        `http://localhost:8000/prediction?id=${employeeId}`
      );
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
          <div className="mt-4 bg-green-100 text-green-700 px-3 py-1 rounded-full">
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
   DASHBOARD
====================== */
const RHDashboard = () => {
  const [activeTab, setActiveTab] = useState("input");

  return (
    <div className="bg-[url('/image/02.jpg')] min-h-screen flex flex-col">
      {/* HEADER */}
      <header className="bg-white border-b px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Database />
          <h1 className="font-bold">HR Analytics Pro</h1>
        </div>
        <LogOut />
      </header>

      <div className="flex flex-1">
        {/* SIDEBAR */}
        <nav className="w-64 bg-white border-r p-6 flex flex-col gap-4">
          <button onClick={() => setActiveTab("input")}>
            <UserPlus /> Saisie Employé
          </button>
          <button onClick={() => setActiveTab("search")}>
            <Search /> Suivi Rétention
          </button>
        </nav>

        {/* MAIN */}
        <main className="flex-1 p-8">
          {activeTab === "input" ? <EmployeeForm /> : <EmployeeSearch />}
        </main>
      </div>
    </div>
  );
};

export default RHDashboard;
