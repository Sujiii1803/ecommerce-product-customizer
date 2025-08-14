import React from 'react';

const PRODUCTS = [
  { id: 'tshirt', label: 'T-Shirt' },
  { id: 'poster', label: 'Poster' },
  { id: 'certificate', label: 'Certificate' },
];

export default function ProductSelector({ value, onChange, baseColor, setBaseColor }) {
  return (
    <div>
      <div className="mb-3">
        <label className="form-label">Product Type</label>
        <select className="form-select" value={value} onChange={e => onChange(e.target.value)}>
          {PRODUCTS.map(p => <option key={p.id} value={p.id}>{p.label}</option>)}
        </select>
      </div>

      <div className="mb-2">
        <label className="form-label">Base / Primary Color</label>
        <div className="d-flex align-items-center gap-2">
          <input type="color" className="form-control form-control-color"
            value={baseColor} onChange={e => setBaseColor(e.target.value)} title="Choose base color" />
          <span className="badge-color" style={{ background: baseColor }}></span>
          <code className="small">{baseColor}</code>
        </div>
      </div>
    </div>
  );
}