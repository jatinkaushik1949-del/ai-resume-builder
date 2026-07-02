import React from "react";

function ColorCustomizer({
  primaryColor,
  setPrimaryColor,
  textColor,
  setTextColor,
  backgroundColor,
  setBackgroundColor,
}) {
  return (
    <div className="card p-3 shadow-sm">
      <h5 className="mb-3">
        Colors
      </h5>

      <label>
        Primary Color
      </label>

      <input
        type="color"
        className="form-control form-control-color mb-3"
        value={primaryColor}
        onChange={(e) =>
          setPrimaryColor(e.target.value)
        }
      />

      <label>
        Text Color
      </label>

      <input
        type="color"
        className="form-control form-control-color mb-3"
        value={textColor}
        onChange={(e) =>
          setTextColor(e.target.value)
        }
      />

      <label>
        Background
      </label>

      <input
        type="color"
        className="form-control form-control-color"
        value={backgroundColor}
        onChange={(e) =>
          setBackgroundColor(e.target.value)
        }
      />
    </div>
  );
}

export default ColorCustomizer;