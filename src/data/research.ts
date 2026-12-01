export const researchThemes = [
  { title: 'Medical imaging', text: 'I study noise reduction and feature fusion for chest radiography and brain MRI classification.', papers: ['two-stage-noise-reduced-pneumonia-detection', 'brain-tumor-classification-mri-fusion'] },
  { title: '3D vision', text: 'My current research explores semantic and temporal 3D Gaussian Splatting for dynamic surgical anatomy. The gesture review covers related challenges in tracking motion and handling occlusion.', papers: ['hand-gesture-recognition-review'] },
  { title: 'Environmental AI', text: 'I compare regression and deep learning methods for tracking air pollution and forecasting organic pollution in urban lakes.', papers: ['air-quality-forecasting-bangladesh', 'lake-water-quality-organic-pollution-prediction'] },
  { title: 'Gesture recognition', text: 'I study how sensors, representations, and modeling choices affect gesture recognition across people and devices.', papers: ['hand-gesture-recognition-review'] }
];

export const openQuestions = [
  { title: 'Cross-subject generalization', text: 'Evaluate on people held out of training and report how results vary across subjects and sensors.' },
  { title: 'Occlusion', text: 'Test which spatial and temporal cues remain reliable when parts of the hand or anatomy are hidden.' },
  { title: 'Low-power inference', text: 'Compare accuracy, latency, and memory on the target device when evaluating smaller models.' }
];
