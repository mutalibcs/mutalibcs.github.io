import { gestureDatasets } from '../../data/datasets';

export function GET() {
  const rows = [
    ['Dataset', 'Modalities', 'Classes', 'Samples', 'Source', 'Reuse terms'],
    ...gestureDatasets.map((dataset) => [dataset.name, dataset.modality, dataset.classes, String(dataset.samples ?? ''), dataset.source, dataset.terms])
  ];
  const text = rows.map((row) => row.map((value) => '"' + (value ?? '').replaceAll('"', '""') + '"').join(',')).join('\r\n');
  return new Response(text, { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
}
