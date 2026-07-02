import React from "react";

function PhotoCropper({
  photo,
  photoSize,
  setPhotoSize,
  photoFit,
  setPhotoFit,
  photoShape,
  setPhotoShape,
}) {
  return (
    <div className="card p-3 mb-3 shadow-sm">
      <h5 className="mb-3">Photo Settings</h5>

      <label className="mb-1">
        Photo Size : {photoSize}px
      </label>

      <input
        type="range"
        min="70"
        max="180"
        value={photoSize}
        onChange={(e) =>
          setPhotoSize(e.target.value)
        }
        className="form-range mb-3"
      />

      <label className="mb-1">
        Photo Fit
      </label>

      <select
        className="form-control mb-3"
        value={photoFit}
        onChange={(e) =>
          setPhotoFit(e.target.value)
        }
      >
        <option value="cover">
          Crop / Fill
        </option>

        <option value="contain">
          Fit Entire Image
        </option>
      </select>

      <label className="mb-1">
        Photo Shape
      </label>

      <select
        className="form-control mb-3"
        value={photoShape}
        onChange={(e) =>
          setPhotoShape(e.target.value)
        }
      >
        <option value="circle">
          Circle
        </option>

        <option value="rounded">
          Rounded Square
        </option>

        <option value="square">
          Square
        </option>
      </select>

      {photo && (
        <div
          style={{
            textAlign: "center",
          }}
        >
          <img
            src={photo}
            alt="preview"
            style={{
              width: `${photoSize}px`,
              height: `${photoSize}px`,
              objectFit: photoFit,
              borderRadius:
                photoShape === "circle"
                  ? "50%"
                  : photoShape === "rounded"
                  ? "15px"
                  : "0px",
              border: "3px solid #2563eb",
            }}
          />
        </div>
      )}
    </div>
  );
}

export default PhotoCropper;