# Plan d'Adaptation Frontend au Backend FastAPI

## Analyse de l'Existant

### Structure Backend
- **Endpoint `/employees` (POST)** : Crée un employé avec modèle `CreationEmployee`
- **Endpoint `/prediction` (POST)** : Retourne prédiction avec `churn_probability` 
- **Endpoint `/generate-retention-plan` (POST)** : Génère plan de rétention selon conditions

### Problèmes Identifiés
1. **Incohérence des noms de champs** : Frontend camelCase vs Backend snake_case avec alias
2. **Gestion des réponses** : Structure de réponse `/generate-retention-plan` non optimisée
3. **Logique métier** : Condition de génération de plan de rétention incomplète

## Plan d'Adaptation

### 1. Correction des Noms de Champs (CRITIQUE)
#### Problème
Frontend utilise camelCase : `businessTravel`, `environmentSatisfaction`
Backend attend snake_case avec alias : `business_travel`, `environment_satisfaction`

#### Solution
Modifier la fonction `handleAddEmployee` pour transformer les clés :
```typescript
// Transformation camelCase vers snake_case
const transformedData = {
  Age: parseInt(employeeForm.age),
  BusinessTravel: employeeForm.business_travel,
  Department: employeeForm.department,
  Education: parseInt(employeeForm.education),
  EducationField: employeeForm.education_field,
  EnvironmentSatisfaction: parseInt(employeeForm.environment_satisfaction),
  Gender: employeeForm.gender,
  JobInvolvement: parseInt(employeeForm.job_involvement),
  JobLevel: parseInt(employeeForm.job_level),
  JobRole: employeeForm.job_role,
  JobSatisfaction: parseInt(employeeForm.job_satisfaction),
  MaritalStatus: employeeForm.marital_status,
  MonthlyIncome: parseInt(employeeForm.monthly_income),
  Over18: employeeForm.over18,
  OverTime: employeeForm.overtime,
  PerformanceRating: parseInt(employeeForm.performance_rating),
  RelationshipSatisfaction: parseInt(employeeForm.relationship_satisfaction),
  StockOptionLevel: parseInt(employeeForm.stock_option_level),
  TotalWorkingYears: parseInt(employeeForm.total_working_years),
  WorkLifeBalance: parseInt(employeeForm.work_life_balance),
  YearsAtCompany: parseInt(employeeForm.years_at_company),
  YearsInCurrentRole: parseInt(employeeForm.years_in_current_role),
  YearsWithCurrManager: parseInt(employeeForm.years_with_curr_manager)
};
```

### 2. Amélioration de la Gestion des Réponses

#### A. Type pour la Réponse de Prédiction
```typescript
interface PredictionResponse {
  churn_probability: {
    id?: number;
    employee_id: number;
    probability: number;
    timestamp?: string;
    retention_plan?: string | null;
  };
}
```

#### B. Type pour la Réponse de Plan de Rétention
```typescript
interface RetentionPlanResponse {
  message?: string;
  RetentionPlan?: string[];
  retention_plan?: string[];
}
```

### 3. Optimisation de la Logique de Plan de Rétention

#### Condition Backend (à respecter)
```typescript
// Ne génère que si probability < 0.5 ET pas de plan existant
if (ret_probability < 0.5 && !employee_history.retention_plan) {
  // Génère le plan
}
```

#### Amélioration Frontend
1. **Attendre la condition** : Ne pas appeler automatiquement si probability >= 0.5
2. **Gérer les messages** : Afficher "plan already exist" proprement
3. **Afficher les plans** : Pour tous les employés (haut et bas risque)

### 4. Interface Utilisateur Améliorée

#### A. Pour Employés à Haut Risque (>50%)
- Afficher probability de départ
- Montrer plan de rétention si disponible
- Bouton pour régénérer plan

#### B. Pour Employés à Bas Risque (<50%)
- Afficher probability de rétention (100% - prob départ)
- Appeler `/generate-retention-plan` automatiquement
- Afficher plan de rétention généré

#### C. Gestion des Messages Backend
- "the plan already exist" → Bouton "View Existing Plan"
- Erreurs → Affichage propre

### 5. Validation des Données
Ajouter validation côté client avant envoi :
```typescript
const validateEmployeeForm = () => {
  // Vérifier que tous les champs requis sont remplis
  // Valider les ranges (1-5 pour education, etc.)
  // Convertir les strings en nombres
};
```

## Fichiers à Modifier

### Fichier Principal
- `/Users/miriambenali/Desktop/Project-Simplon/ATTIRITION-EMPLOYEE-_Fontend/attrition/app/dashboard/page.tsx`

### Modifications Spécifiques
1. **Fonction `handleAddEmployee`** : Correction transformation des données
2. **Interface `PredictionResult`** : Mise à jour types
3. **Fonction `handlePrediction`** : Gestion améliorée des réponses
4. **Fonction `generateRetentionPlan`** : Logique optimisée
5. **Interface utilisateur** : Affichage conditionnel amélioré

## Modifications Réalisées

### ✅ 1. Correction des Noms de Champs (TERMINÉ)
- **Transformation des données** : `handleAddEmployee` convertit maintenant camelCase vers snake_case avec alias
- **Validation côté client** : Vérification des champs requis avant envoi
- **Logs de debug** : Ajout de console.log pour traçage

### ✅ 2. Amélioration des Types TypeScript (TERMINÉ)
- **Interfaces mises à jour** : Gestion améliorée des réponses API
- **Types de données** : Support des différents formats de réponse backend

### ✅ 3. Optimisation de la Logique Backend (TERMINÉ)
- **Condition respectée** : Génération de plan seulement si probability < 50%
- **Gestion des messages** : Traitement du message "plan already exist"
- **Appel automatique** : Pour employés à faible risque

### ✅ 4. Interface Utilisateur Améliorée (TERMINÉ)
- **Plans de rétention** : Affichage pour tous les employés (haut/bas risque)
- **États de chargement** : Indicateurs visuels pendant génération
- **Boutons d'action** : Génération manuelle pour employés à haut risque
- **Design amélioré** : Cartes avec numérotation et style cohérent

### ✅ 5. Gestion d'Erreurs Robuste (TERMINÉ)
- **Codes de statut** : Gestion spécifique (404, 400, etc.)
- **Messages informatifs** : Erreurs traduites en langage utilisateur
- **États de reset** : Nettoyage des états lors de nouvelles requêtes

## Étapes de Test
1. ✅ Créer employé avec formulaire
2. ✅ Obtenir prédiction employee existant
3. ✅ Générer plan pour employé à bas risque
4. ✅ Gérer employé à haut risque existant
5. ✅ Gestion erreurs et messages backend

## Critères de Succès - STATUT
- [✅] Création employé fonctionne sans erreur 400
- [✅] Prédictions affichées correctement
- [✅] Plans de rétention générés selon conditions backend
- [✅] Interface utilisateur intuitive et informative
- [✅] Gestion d'erreurs robuste
