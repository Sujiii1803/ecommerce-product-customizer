import React from 'react';

export default function Preview({ state, previewRef }) {
  const { product, baseColor, text, textColor, fontFamily, fontSize, textX, textY, imageDataUrl, imageScale, imageX, imageY } = state;

  const shapeClass = product === 'tshirt' ? 'shape-tshirt' : product === 'poster' ? 'shape-poster' : 'shape-certificate';

  return (
    <div className="preview-wrapper">
      <div className="preview-board bg-body" ref={previewRef}>
        <div className={`product-shape ${shapeClass}`} style={{ color: product === 'tshirt' ? baseColor : undefined, background: product !== 'tshirt' ? baseColor : undefined }} />
        {/* Text */}
        {text?.trim()?.length > 0 && (
          <div
            className="preview-text"
            style={{
              left: textX + '%',
              top: textY + '%',
              color: textColor,
              fontFamily,
              fontSize: fontSize + 'px'
            }}
          >
            {text}
          </div>
        )}
        {/* Image */}
        {imageDataUrl && (
          <img
            className="preview-image"
            src={imageDataUrl}
            alt="uploaded"
            style={{
              left: imageX + '%',
              top: imageY + '%',
              width: imageScale + '%'
            }}
          />
        )}
      </div>
    </div>
  );
}