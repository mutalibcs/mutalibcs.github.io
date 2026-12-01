export const datasets: Record<string, { name: string; source?: string; terms: string; modality: string; classes?: string; samples?: number }> = {
  chest: { name: 'Chest X-Ray Images (Pneumonia)', source: 'https://www.kaggle.com/datasets/paultimothymooney/chest-xray-pneumonia', terms: 'CC BY 4.0, as stated in the Kaggle dataset description.', modality: 'Pediatric chest radiographs' },
  binaryMri: { name: 'Two-class brain tumor MRI benchmark', terms: 'License and download link are unconfirmed for the exact copy used.', modality: 'MRI images' },
  multiclassMri: { name: 'Four-class brain tumor MRI benchmark', terms: 'Check the terms for each constituent source (Figshare, SARTAJ, and Br35H).', modality: 'MRI images' },
  cbc: { name: 'Patient-level Complete Blood Count records', terms: 'Public access and reuse terms are unconfirmed.', modality: 'Tabular blood counts' },
  air: { name: 'Air Quality Index of Bangladesh', source: 'https://www.kaggle.com/datasets/tahmidmir/air-quality-index-of-bangladesh-dataset', terms: 'CC0 1.0, as listed on Kaggle.', modality: 'Air quality measurements' },
  lakes: { name: 'Dhaka lake water-quality records', source: 'https://doe.gov.bd/', terms: 'The paper identifies the Department of Environment as the source. Reuse terms for the exact extract are unconfirmed.', modality: 'Water quality measurements' },
  shrec: { name: 'SHREC’17 Track', source: 'https://doi.org/10.2312/3dor.20171049', terms: 'Consult the dataset provider for reuse terms.', modality: 'Depth and hand skeleton', classes: '14 or 28', samples: 2800 },
  dhg: { name: 'DHG-14/28', source: 'https://openaccess.thecvf.com/content_cvpr_2016_workshops/w21/html/De_Smedt_Skeleton-Based_Dynamic_Hand_CVPR_2016_paper.html', terms: 'Consult the dataset provider for reuse terms.', modality: 'Depth and hand skeleton', classes: '14 or 28', samples: 2800 },
  chalearn: { name: 'ChaLearn LAP IsoGD', source: 'https://chalearnlap.cvc.uab.cat/dataset/21/description/', terms: 'Consult the challenge data terms.', modality: 'RGB and depth', classes: '249', samples: 47933 },
  nvgesture: { name: 'NVGesture', source: 'https://research.nvidia.com/publication/2016-06_online-detection-and-classification-dynamic-hand-gestures-recurrent-3d', terms: 'Consult NVIDIA’s dataset terms.', modality: 'RGB, depth, and infrared', classes: '25', samples: 1532 }
};

export const gestureDatasets = ['shrec', 'dhg', 'chalearn', 'nvgesture'].map((key) => datasets[key]);
