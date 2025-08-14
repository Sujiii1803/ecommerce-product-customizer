import React, { useEffect, useMemo, useRef, useState } from 'react';
import ProductSelector from './components/ProductSelector.jsx';
import CustomizerTools from './components/CustomizerTools.jsx';
import Preview from './components/Preview.jsx';
import ExportButtons from './components/ExportButtons.jsx';
import { loadState, saveState } from './storage.js';

const DEFAULTS = {
  product: 'tshirt',            // 'tshirt' | 'poster' | 'certificate'
  baseColor: '#2d6cdf',         // base/background color
  text: 'Your Text Here',
  textColor: '#ffffff',
  fontFamily: 'Inter, Arial, sans-serif',
  fontSize: 36,
  textX: 50, // percentage
  textY: 40, // percentage
  imageDataUrl: null,
  imageScale: 60, // percentage of preview width
  imageX: 50,
  imageY: 60,
  theme: 'light'
};

export default function App() {
  const [state, setState] = useState(() => (loadState() || DEFAULTS));
  const previewRef = useRef(null);

  useEffect(() => { saveState(state); }, [state]);

  const productLabel = useMemo(() => ({
    tshirt: 'T-Shirt',
    poster: 'Poster',
    certificate: 'Certificate'
  }[state.product]), [state.product]);

  return (
    <div className={state.theme === 'dark' ? 'bg-dark text-light min-vh-100' : 'bg-light text-dark min-vh-100'}>
      <header className="py-3 border-bottom mb-3 bg-body">
        <div className="container d-flex justify-content-between align-items-center">
          <h1 className="h4 m-0 title">🛍️ E-commerce Product Customizer</h1>
          <div className="d-flex gap-2 align-items-center">
            <span className="small">Theme</span>
            <div className="form-check form-switch m-0">
              <input className="form-check-input" type="checkbox"
                checked={state.theme === 'dark'}
                onChange={e => setState(s => ({...s, theme: e.target.checked ? 'dark' : 'light'}))}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="container pb-5">
        <div className="row g-4">
          <div className="col-lg-4">
            <div className="card shadow-sm control-card">
              <div className="card-body">
                <h5 className="card-title mb-3">1) Choose Product</h5>
                <ProductSelector
                  value={state.product}
                  onChange={(product) => setState(s => ({...s, product}))}
                  baseColor={state.baseColor}
                  setBaseColor={(baseColor) => setState(s => ({...s, baseColor}))}
                />
                <hr/>
                <h5 className="card-title mb-3">2) Customize</h5>
                <CustomizerTools
                  state={state}
                  setState={setState}
                />
              </div>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="card shadow-sm control-card">
              <div className="card-body">
                <h5 className="card-title d-flex justify-content-between align-items-center">
                  <span>Live Preview</span>
                  <span className="badge bg-secondary">{productLabel}</span>
                </h5>
                <Preview state={state} previewRef={previewRef} />
              </div>
            </div>
          </div>

          <div className="col-lg-3">
            <div className="card shadow-sm control-card">
              <div className="card-body">
                <h5 className="card-title mb-3">3) Export</h5>
                <ExportButtons state={state} previewRef={previewRef} />
                <div className="small text-muted mt-2">
                  Exports include current text, color, and uploaded image.
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}