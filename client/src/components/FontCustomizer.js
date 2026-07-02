import React from "react";

function FontCustomizer({
  selectedFont,
  setSelectedFont,
}) {
  return (
    <div className="card p-3 mb-3 shadow-sm">
      <h5 className="mb-3">
        Font Style
      </h5>

      <select
        className="form-control"
        value={selectedFont}
        onChange={(e) =>
          setSelectedFont(e.target.value)
        }
      >
        <option>Arial</option>
        <option>Georgia</option>
        <option>Verdana</option>
        <option>Tahoma</option>
        <option>Courier New</option>
        <option>Times New Roman</option>
        <option>Trebuchet MS</option>
      </select>
    </div>
  );
}

export default FontCustomizer;