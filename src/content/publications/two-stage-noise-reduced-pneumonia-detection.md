---
title: "Two-Stage Noise-Reduced Pneumonia Detection in Chest X-Ray Images using Denoising Autoencoder–CNN Integration"
authors:
  - "Md Abdul Mutalib"
  - "Kopil Das"
  - "Mohammad Hossain"
  - "Shahriar Hussain"
  - "Avijit Deb Nath"
  - "Md Mahmud Zaman"
  - "Md. Alamgir Hossain"
type: "conference"
year: 2026
date: "2026-04-16"
venue: "2026 IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence & Networking (QPAIN)"
conference: "2026 IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence & Networking (QPAIN)"
location: "Chittagong, Bangladesh"
publisher: "IEEE"
pages: "1-6"
doi: "10.1109/QPAIN69676.2026.11546042"
publisherUrl: "https://doi.org/10.1109/QPAIN69676.2026.11546042"
localPdf: "/publication/two-stage-noise-reduced-pneumonia-detection/paper.pdf"
pdfVersionLabel: "Full Text (PDF)"
featured: true
firstAuthor: true
isLead: true
topics:
  - "Medical AI"
  - "Deep Learning"
  - "Chest X-Ray"
  - "Pneumonia Detection"
  - "Denoising Autoencoder"
summary: "A two-stage deep learning pipeline integrating a Denoising Autoencoder (DAE) with a CNN classifier to suppress imaging artifacts, achieving 92.9% accuracy (+6.8 percentage points over baseline) and 90.9% balanced accuracy on the study dataset."
updated: "2026-11-30"
repro:
  datasets: ["chest"]
  split: "5,216 training, 16 validation, and 624 test images."
  preprocessing: "Resize to 224 × 224 RGB, rescale to [0,1], and augment training images only."
  settings: "Batch size 32. Denoising autoencoder trained for 20 epochs with MSE and Gaussian noise (σ = 0.05). The CNN used Adam and class-weighted binary cross-entropy."
  medical: true
  steps: ["Chest radiographs", "Image normalization", "Denoising autoencoder", "CNN classifier", "Held-out evaluation"]
  result: "92.9% accuracy versus 86.1% for the CNN baseline"
legacyRedirects:
  - "/publication/2026-04-01-two-stage-noise-reduced-pneumonia-detection-chest-x-ray/"
  - "/publication/2026-04-01-two-stage-noise-reduced-pneumonia-detection-chest-x-ray"
---

## Abstract

Pneumonia remains a major cause of morbidity and mortality worldwide, with chest X-ray imaging serving as a primary tool for early diagnosis. However, the presence of noise, artifacts, and low-quality acquisitions significantly degrades image interpretability and limits the effectiveness of automated deep learning–based detection systems. Conventional convolutional neural networks (CNNs) are particularly sensitive to such degradations, leading to reduced classification reliability. To address this limitation, we propose a hybrid deep learning framework that integrates a denoising autoencoder (DAE) with a CNN for robust pneumonia detection from chest X-ray images. The DAE is trained to reconstruct clean images from noisy inputs, enabling the suppression of noise while preserving diagnostically relevant features, and is subsequently coupled with a CNN classifier in a unified pipeline. The proposed model is evaluated on the publicly available Kaggle chest X-ray dataset using data augmentation, class-weighted loss, and early stopping to mitigate class imbalance and overfitting. Experimental results demonstrate that the DAE-CNN framework consistently outperforms a CNN-only baseline, achieving an accuracy of 92.9%, an F1-score of 94.6%, and a balanced accuracy of 90.9%, compared to 86.1% accuracy and an F1-score of 89.8% obtained without denoising. These results highlight the effectiveness of incorporating learnable denoising into deep learning pipelines and underscore its potential for improving the robustness and reliability of automated pneumonia detection in benchmark imaging scenarios.
