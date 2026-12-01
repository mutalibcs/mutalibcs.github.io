---
title: "Machine Learning-Based Air Quality Forecasting in Key Urban-Industrial Zones of Bangladesh"
authors:
  - "Md. Anamul Hossain Chowdhury"
  - "Rumi Chowdhury"
  - "Md Abdul Mutalib"
  - "Rayhan Mahmud Rakib"
  - "Pujan Dey Anik"
  - "Saeid Islam Tanvir"
type: "conference"
year: 2025
date: "2025-07"
venue: "16th International Conference on Computing, Communication and Networking Technologies (ICCCNT 2025)"
conference: "16th International Conference on Computing, Communication and Networking Technologies (ICCCNT 2025)"
location: "IIT Indore, India"
publisher: "IEEE"
pages: "1-7"
repositoryUrl: "https://www.researchgate.net/publication/396399680_Machine_Learning-Based_Air_Quality_Forecasting_in_Key_Urban-Industrial_Zones_of_Bangladesh"
localPdf: "/publication/air-quality-forecasting-bangladesh/paper.pdf"
pdfVersionLabel: "Full Text (PDF)"
featured: true
firstAuthor: false
isLead: false
topics:
  - "Machine Learning"
  - "Environmental AI"
  - "Air Quality Forecasting"
  - "XGBoost"
  - "Urban Analytics"
summary: "Investigates machine learning forecasting of the Air Quality Index (AQI) across industrial and urban regions in Bangladesh over a decade-long dataset (2013–2022) with Random Forest, Decision Trees, KNN, and XGBoost, achieving R²=0.997 and MAE=0.349 with XGBoost."
updated: "2026-11-30"
repro:
  datasets: ["air"]
  split: "80% training and 20% test."
  preprocessing: "Clean multi-pollutant records and prepare predictor columns for AQI regression."
  settings: "Compare random forest, decision tree, K-nearest neighbors, and XGBoost."
  steps: ["Pollutant measurements", "Prepare predictor variables", "Compare regressors", "Evaluate AQI predictions"]
  result: "XGBoost achieved R² = 0.997 and MAE = 0.349"
legacyRedirects: []
---

## Abstract

Worldwide air contamination stands as a serious problem which produces huge effects on human health and the climate as well as the economy. This research explores the prediction of Air Quality Index across essential industrial and urban regions in Bangladesh through RF, DT, KNN, and XGBoost machine learning algorithms. A time-span dataset from July 2013 until September 2022 presents information about CO, PM10, NOx, PM2.5, and O3 alongside other pollutants. We aim to choose the best ML model for predicting Air Quality Index and explore trends related to particulate matter in air quality. The research found that XGBoost performs as the best model by achieving MAE 0.349 and R² value 0.997. Our focus centers on PM2.5 and PM10 because they significantly worsen air quality and we have selected target-based pollution reduction approaches as our main strategy. The research demonstrates that advanced machine learning models are highly reliable in predicting air quality, making them useful tools for monitoring the environment and deciding on actions.
