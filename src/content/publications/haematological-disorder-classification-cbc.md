---
title: "A Semi-Supervised and Explainable Stacked Ensemble Model for Multi-Class Haematological Disorder Classification Using Complete Blood Count Data"
authors:
  - "Kopil Das"
  - "Noshin Amina"
  - "Md Abdul Mutalib"
  - "Nasrin Chowdhury"
  - "Mohaiminul Islam"
type: "book"
year: 2026
date: "2026-01"
venue: "Taylor & Francis Book Chapter"
publisher: "Taylor & Francis"
pages: "1-16"
repositoryUrl: "https://www.researchgate.net/publication/396650424_A_Semi-Supervised_and_Explainable_Stacked_Ensemble_Model_for_Multi-Class_Haematological_Disorder_Classification_Using_Complete_Blood_Count_Data"
localPdf: "/publication/haematological-disorder-classification-cbc/chapter.pdf"
alternatePdfPaths:
  - "/publication/haematological-disorder-classification-cbc/paper.pdf"
pdfVersionLabel: "Full Text (PDF)"
featured: true
firstAuthor: false
isLead: false
topics:
  - "Medical AI"
  - "Semi-Supervised Learning"
  - "Haematology"
  - "Explainable AI (XAI)"
  - "Ensemble Learning"
summary: "Proposes a semi-supervised multi-class classification pipeline using Complete Blood Count (CBC) data with Label Spreading, SMOTE-Tomek resampling, and a seed-averaged stacked ensemble (RF, Extra Trees, SVC, Logistic Regression, Gradient Boosting, XGBoost), achieving 94.94% accuracy with SHAP explainability."
updated: "2026-11-30"
repro:
  datasets: ["cbc"]
  split: "80% labeled training pool and 20% held-out labeled test set. Unlabeled examples were used only in the semi-supervised pool."
  preprocessing: "Median imputation and standardization fitted on the training data, followed by Label Spreading and SMOTE–Tomek resampling."
  settings: "Retain pseudo-labels above 0.85 confidence. Stack six classifiers with a logistic regression meta-learner."
  seed: "42, 202, and 777"
  medical: true
  steps: ["CBC records", "Preprocess and engineer features", "Pseudo-label and resample", "Stacked classifiers", "Held-out evaluation and SHAP"]
  result: "94.94% accuracy on the held-out test set"
legacyRedirects: []
---

## Abstract

Accurate interpretation of Complete Blood Count (CBC) data is essential for diagnosing haematological disorders, but manual analysis is time-consuming, subjective, and challenging in resource-constrained clinical settings. This research proposes a semi-supervised multi-class classification method for haematological diseases based on regular CBC values, clinically relevant feature engineering, a seed-averaged stacked ensemble classifier, and explainable artificial intelligence approaches. The proposed architecture is built on 1,281 labeled CBC samples at the patient level and 643 unlabeled routine CBC reports. We trained a stacked ensemble of Random Forest, Extra Trees, Support Vector Classifier, Logistic Regression, Gradient Boosting and XGBoost with logistic regression as a meta-learner. Training data was resampled to handle class imbalance using SMOTE Tomek resampling. The final seed-averaged model attained the accuracy of 94.94% on the held-out test set. Permutation importance and SHAP explainability analysis showed clinically relevant predictors such as haemoglobin level, platelet count, white blood cell count, MCV-related characteristics and red-cell indices. The results suggest that semi-supervised learning, engineered CBC features and stacked ensemble modeling can give an effective and interpretable solution for deployment in low-resource clinical environments to multi-class haematological disorder classification utilizing routine CBC data.
