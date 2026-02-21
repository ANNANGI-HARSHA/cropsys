import pandas as pd
import pickle
import warnings
from sklearn.model_selection import train_test_split, GridSearchCV, StratifiedKFold
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.metrics import accuracy_score, classification_report

# Silence joblib warnings
warnings.filterwarnings("ignore", category=UserWarning, module="joblib")

# ==============================
# Load base dataset
# ==============================
DATA_PATH = "crop_recommendation.csv"
data = pd.read_csv(DATA_PATH)

# ==============================
# Load farmer feedback (if any)
# ==============================
try:
    feedback = pd.read_csv("feedback.csv")
    feedback = feedback[feedback["feedback_type"] == "wrong"]

    if not feedback.empty:
        print(f"🔄 Adding {len(feedback)} feedback samples to training data...")
        feedback = feedback.rename(columns={"farmer_choice_crop": "label"})
        data = pd.concat([data, feedback], ignore_index=True)
    else:
        print("ℹ️ No feedback to add.")
except FileNotFoundError:
    print("⚠️ feedback.csv not found. Proceeding with original dataset only.")

# ==============================
# Features & labels
# ==============================
X = data[['N','P','K','temperature','humidity','pH','rainfall']]
y = data['label']

# ==============================
# Handle missing values
# ==============================
X = X.fillna(X.median())

# ==============================
# Remove classes with only 1 sample (stratify safe)
# ==============================
counts = y.value_counts()
valid_classes = counts[counts > 1].index
X = X[y.isin(valid_classes)]
y = y[y.isin(valid_classes)]

# ==============================
# Train-test split
# ==============================
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42
)

# ==============================
# Pipeline (scaling + classifier)
# ==============================
pipe = Pipeline([
    ("scaler", StandardScaler()),
    ("clf", RandomForestClassifier(random_state=42))
])

# ==============================
# GridSearch parameters
# ==============================
param_grid = {
    "clf__n_estimators": [100, 200],
    "clf__max_depth": [10, 20, None],
    "clf__min_samples_split": [2, 5],
    "clf__min_samples_leaf": [1, 2]
}

# Stratified K-Fold
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)

# ==============================
# GridSearchCV
# ==============================
grid = GridSearchCV(
    estimator=pipe,
    param_grid=param_grid,
    cv=cv,
    scoring="accuracy",
    n_jobs=1,
    verbose=1
)

# ==============================
# Fit model
# ==============================
grid.fit(X_train, y_train)
best_model = grid.best_estimator_

# ==============================
# Evaluate
# ==============================
y_pred = best_model.predict(X_test)
print("\n=== Training Results ===")
print(f"Best Params: {grid.best_params_}")
print(f"Cross-Validation Accuracy: {grid.best_score_:.4f}")
print(f"Test Accuracy: {accuracy_score(y_test, y_pred):.4f}")
print("\nClassification Report:\n", classification_report(y_test, y_pred))

# ==============================
# Save model
# ==============================
with open("crop_model.pkl", "wb") as f:
    pickle.dump(best_model, f)

print("\n✅ Model trained and saved as crop_model.pkl")
