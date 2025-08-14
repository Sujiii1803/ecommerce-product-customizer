import React, { useRef } from 'react';

export default function CustomizerTools({ state, setState }) {
  const fileRef = useRef(null);

  const onImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setState(s => ({ ...s, imageDataUrl: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const clearImage = () => setState(s => ({ ...s, imageDataUrl: null }));

  return (
    <div className="vstack gap-3">
      <div>
        <label className="form-label">Custom Text</label>
        <input
          className="form-control"
          placeholder="Type something..."
          value={state.text}
          onChange={e => setState(s => ({...s, text: e.target.value}))}
        />
      </div>

      <div className="row g-2">
        <div className="col-6">
          <label className="form-label">Font Size</label>
          <input type="range" min="10" max="80" value={state.fontSize}
            className="form-range"
            onChange={e => setState(s => ({...s, fontSize: +e.target.value}))}/>
        </div>
        <div className="col-6">
          <label className="form-label">Text Color</label>
          <input type="color" className="form-control form-control-color"
            value={state.textColor}
            onChange={e => setState(s => ({...s, textColor: e.target.value}))} />
        </div>
      </div>

      <div>
        <label className="form-label">Font Family</label>
        <select className="form-select" value={state.fontFamily}
          onChange={e => setState(s => ({...s, fontFamily: e.target.value}))}>
          <option value="Inter, Arial, sans-serif">Inter / System</option>
          <option value="Georgia, serif">Georgia</option>
          <option value="'Times New Roman', Times, serif">Times New Roman</option>
          <option value="Courier New, monospace">Courier New</option>
          <option value="Roboto, Arial, sans-serif">Roboto (fallback)</option>
        </select>
      </div>

      <div className="row g-2">
        <div className="col-6">
          <label className="form-label">Text X (%)</label>
          <input type="range" min="0" max="100" value={state.textX}
            className="form-range"
            onChange={e => setState(s => ({...s, textX: +e.target.value}))}/>
        </div>
        <div className="col-6">
          <label className="form-label">Text Y (%)</label>
          <input type="range" min="0" max="100" value={state.textY}
            className="form-range"
            onChange={e => setState(s => ({...s, textY: +e.target.value}))}/>
        </div>
      </div>

      <div className="mt-2">
        <label className="form-label">Upload Image / Logo</label>
        <div className="d-flex gap-2">
          <input ref={fileRef} type="file" accept="image/*" className="form-control" onChange={onImageUpload} />
          <button className="btn btn-outline-secondary" type="button" onClick={() => fileRef.current?.click()}>Browse</button>
        </div>
        {state.imageDataUrl && (
          <div className="mt-2 d-flex align-items-center gap-2">
            <button className="btn btn-sm btn-outline-danger" type="button" onClick={clearImage}>Remove Image</button>
          </div>
        )}
      </div>

      {state.imageDataUrl && (
        <div className="row g-2">
          <div className="col-6">
            <label className="form-label">Image Scale (%)</label>
            <input type="range" min="10" max="100" value={state.imageScale}
              className="form-range"
              onChange={e => setState(s => ({...s, imageScale: +e.target.value}))}/>
          </div>
          <div className="col-6">
            <label className="form-label">Image X (%)</label>
            <input type="range" min="0" max="100" value={state.imageX}
              className="form-range"
              onChange={e => setState(s => ({...s, imageX: +e.target.value}))}/>
          </div>
          <div className="col-12">
            <label className="form-label">Image Y (%)</label>
            <input type="range" min="0" max="100" value={state.imageY}
              className="form-range"
              onChange={e => setState(s => ({...s, imageY: +e.target.value}))}/>
          </div>
        </div>
      )}
    </div>
  );
}