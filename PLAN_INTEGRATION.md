# Plan d'Intégration Backend - Dashboard "Low Risk Employee"

## Analyse du Code Existant

### Structure Actuelle
- Le dashboard utilise l'endpoint `/prediction` pour obtenir les résultats de prédiction
- La partie "Low Risk Employee" s'affiche quand `safeParseProbability(predictionResult.probability) <= 50`
- Le plan de rétention est actuellement affiché seulement pour les employés à haut risque (`> 50%`)

### Backend Endpoint à Intégrer
```python
@app.post("/generate-retention-plan")
def generate_retention(request: EmployeeId, db: Session = Depends(get_db)):
```

## Plan de Modification

### 1. Analyse de l'Endpoint Backend
- **Condition**: Génère un plan seulement si `probability < 0.5` ET `retention_plan` n'existe pas
- **Retour**: Plan de rétention (liste de strings) ou message d'erreur
- **Probability**: Le backend utilise `ret_probability = employee_history.probability` (probabilité de départ)

### 2. Modifications Frontend Nécessaires

#### A. Ajout d'un State pour le Plan de Rétention
```typescript
const [retentionPlan, setRetentionPlan] = useState<string[] | null>(null);
```

#### B. Fonction pour Appeler l'Endpoint de Plan
```typescript
const handleGenerateRetentionPlan = async () => {
  if (!employeeId) return;
  // Appel à /generate-retention-plan
};
```

#### C. Modification de la Partie "Low Risk Employee"
- Appeler automatiquement l'endpoint `/generate-retention-plan` quand on détecte un "Low Risk Employee"
- Afficher la **probability de rétention** (100% - probability de départ)
- Afficher le **plan de rétention** généré

### 3. Structure de Données Attendue

#### Du Backend
```typescript
// Réponse de /generate-retention-plan
{
  "message": "string" // ou plan de rétention
}

// Ou potentiellement
{
  "RetentionPlan": ["Action 1", "Action 2", "Action 3"]
}
```

#### Frontend State
```typescript
interface RetentionPlanResponse {
  retention_plan?: string[];
  probability?: number;
  message?: string;
}
```

### 4. Interface Utilisateur Proposée

#### Pour les Employés à Faible Risque
- **Probability de Rétention**: Afficher (100% - probability de départ)
- **Plan de Rétention**: Liste des actions recommandées
- **Design**: Garder le style vert existant mais enrichir avec le plan

### 5. Workflow Utilisateur
1. L'utilisateur entre un Employee ID et clique "Check"
2. Le système affiche les résultats de prédiction
3. Si probability <= 50% (faible risque):
   - Afficher la probability de rétention
   - Appeler automatiquement `/generate-retention-plan`
   - Afficher le plan de rétention généré

### 6. Gestion des Erreurs
- Gérer le cas où le plan existe déjà
- Gérer les erreurs de connexion backend
- Afficher des messages informatifs

## Fichiers à Modifier
1. `/Users/miriambenali/Desktop/Project-Simplon/ATTIRITION-EMPLOYEE-_Fontend/attrition/app/dashboard/page.tsx`

## Questions à Clarifier
1. L'endpoint `/generate-retention-plan` retourne-t-il directement le plan ou faut-il parser la réponse ?
2. Comment gérer le cas où le plan existe déjà (message: "the plan already exist") ?
3. Faut-il afficher un bouton pour régénérer le plan ou le faire automatiquement ?
