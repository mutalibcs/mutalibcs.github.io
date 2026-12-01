---
title: "Hybrid Deep Learning and Radiomic Shape Feature Fusion for Automated Brain Tumor Classification from MRI Images"
authors:
  - "Md Rashidul Islam"
  - "Abdulla Al Mobassir"
  - "Md Abdul Mutalib"
  - "Anamul Haque"
  - "Md. Abul Ala Moududi"
  - "Rakibul Islam"
  - "Md Mehedi Hasan"
  - "Nafizur Rahman"
  - "Najmul Haque"
  - "Abu Saleh Musa Miah"
  - "Md. Saiful Islam"
type: "conference"
year: 2026
date: "2026-04"
venue: "2026 IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence & Networking (QPAIN)"
conference: "2026 IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence & Networking (QPAIN)"
location: "Chittagong, Bangladesh"
publisher: "IEEE"
pages: "1-6"
doi: "10.1109/QPAIN69676.2026.11545798"
publisherUrl: "https://doi.org/10.1109/QPAIN69676.2026.11545798"
localPdf: "/publication/brain-tumor-classification-mri-fusion/paper.pdf"
pdfVersionLabel: "Full Text (PDF)"
featured: true
firstAuthor: false
topics:
  - "Medical AI"
  - "Deep Learning"
  - "Brain Tumor"
  - "MRI"
  - "Feature Fusion"
summary: "A hybrid deep learning and radiomic shape feature fusion framework leveraging EfficientNetB0 with dual spatial pooling to achieve 94% binary and 84.5% multiclass brain tumor classification on MRI benchmark scans."
updated: "2026-11-30"
repro:
  datasets: ["binaryMri", "multiclassMri"]
  split: "The binary experiment used a stratified 70% training, 15% validation, 15% test split. The four-class benchmark had 5,712 training and 1,411 test images."
  preprocessing: "Convert to RGB and resize to 224 × 224. Crop and pad four-class images. Normalize for EfficientNet inputs."
  settings: "EfficientNetB0 with global average and max pooling, combined with auxiliary radiomic features. Training starts with a frozen backbone and then fine-tunes it."
  medical: true
  steps: ["Brain MRI", "Resize and normalize", "CNN and radiomic features", "Feature fusion", "Tumor classification"]
  result: "94% binary and 84.5% multiclass accuracy"
legacyRedirects:
  - "/publication/2026-01-01-2026-ieee-2nd-international-conference-on-quantum-photonics-artificial-intelligence-networking-qpain/"
  - "/publication/2026-01-01-2026-ieee-2nd-international-conference-on-quantum-photonics-artificial-intelligence-networking-qpain"
  - "/publication/brain-tumor-classification-mri-fusion"
  - "/publication/brain-tumor-classification-mri-fusion/"
---

## Abstract

Brain tumor diagnosis using magnetic resonance imaging is a critical challenging task due to variations in tumor appearance, class imbalance, and limited labeled medical data. Accurate and robust automated classification systems can significantly assist radiologists in early diagnosis and clinical decisionmaking. We propose the hybrid EfficientNet, Restnet1 based deep learning frameworks for both binary (tumor vs. no tumor) and multiclasses brain tumor classification using MRI images. The transfer learning with EfficientNetB0 as the backbone for effective feature extraction, combined with global average pooling and global max pooling to capture complementary spatial information. To enhance robustness and discriminative capability, an adaptive feature fusion strategy used, integrating deep CNN features with auxiliary radiomic features. Separate preprocessing pipelines and augmentation strategies are designed for binary and multiclass datasets to address data heterogeneity and class imbalance. The models are trained using a two-phase strategy involving frozen-backbone training followed by controlled finetuning. Extensive experiments are conducted on two publicly available brain MRI datasets. The proposed framework achieves 94% accuracy in binary classification and 84.5% accuracy in multiclass classification, with high tumor recall and balanced performance across classes. Experimental results and ablation studies demonstrate that hybrid feature fusion significantly improves classification performance compared to baseline CNN models. The proposed approach offers a robust, efficient, and clinically applicable solution for automated brain tumor classification in MRI.
