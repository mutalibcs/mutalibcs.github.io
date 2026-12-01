---
title: "Assessment and Prediction of Organic Pollution Index Using Deep Learning Models: A Case Study of Major Lakes in Dhaka City, Bangladesh"
authors:
  - "Md Abdul Mutalib"
  - "Md. Anamul Hossain Chowdhury"
  - "Rayhan Mahmud Rakib"
  - "Rumi Chowdhury"
  - "Saeid Islam Tanvir"
  - "Md Abdur Rashid Sarker"
  - "Md. Fahad Jubayer"
type: "conference"
year: 2025
date: "2025-07"
venue: "16th International Conference on Computing, Communication and Networking Technologies (ICCCNT 2025)"
conference: "16th International Conference on Computing, Communication and Networking Technologies (ICCCNT 2025)"
location: "IIT Indore, India"
publisher: "IEEE"
pages: "1-7"
repositoryUrl: "https://www.researchgate.net/publication/393664724_Assessment_and_Prediction_of_Organic_Pollution_Index_Using_Deep_Learning_Models_A_Case_Study_of_Major_Lakes_in_Dhaka_City_Bangladesh"
localPdf: "/publication/lake-water-quality-organic-pollution-prediction/paper.pdf"
pdfVersionLabel: "Full Text (PDF)"
featured: true
firstAuthor: true
isLead: false
topics:
  - "Deep Learning"
  - "Environmental AI"
  - "Water Quality Prediction"
  - "CNN-LSTM"
  - "TabNet"
summary: "Evaluates and forecasts the Organic Pollution Index (OPI) across three major urban lakes in Dhaka City (Dhanmondi, Hatirjheel, and Gulshan) over six years (2019–2024) using CNN, TabNet, CNN-LSTM, and XGBoost architectures, achieving R²=0.9969 with CNN."
updated: "2026-11-30"
repro:
  datasets: ["lakes"]
  split: "The CNN training configuration reports a 0.2 validation split."
  preprocessing: "Prepare physicochemical measurements from Dhanmondi, Hatirjheel, and Gulshan lakes for predicting OPI."
  settings: "CNN trained for up to 100 epochs, batch size 32. The study compared it with TabNet, CNN–LSTM, XGBoost, and an ensemble."
  steps: ["Lake water measurements", "Prepare features", "Train regression models", "Compare OPI forecasts"]
  result: "CNN achieved R² = 0.9969 and MAE = 0.1888"
legacyRedirects: []
---

## Abstract

Dhaka City has experienced rapid urbanization that has polluted its major lakes organically and urgent need of the hour are accurate assessment and prediction methods to handle water management sustainably. This current study evaluates and forecasts the Organic Pollution Index (OPI) by using deep learning techniques from the analysis of water quality data of three lakes (Dhanmondi, Hatirjheel and Gulshan) pH, DO, BOD, COD, TDS, Chloride, Turbidity, SS, and Total Alkalinity TDS, EC, collected over six years (2019-2024). Our models are Convolutional Neural Network (CNN), TabNet, a combination of CNN – LSTM network and XGBoost: CNN gives the best results (R²= 0.9969, MAE= 0.1888). Three different models (weighted CNN, TabNet, and XGBoost) combination represented in the form of an ensemble model yields the best trade-offs between calibration ability (R²=0.9856) and robustness while the importance of features can be easily interpreted in the case of the TabNet. Results show the effectiveness of deep learning when used to capture nonlinear relationships to predict OPI using a scalable tool for real-time monitoring of pollution.
