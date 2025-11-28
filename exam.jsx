import { useState } from "react";

export default function InputBox({ placeholder = "Enter text...", buttonText = "Create" }) {
  const [value, setValue] = useState("");
  const [output, setOutput] = useState("");

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <div style={{
        display: "flex",
        gap: "10px",
        padding: "12px",
        border: "2px solid #bbb",
        borderRadius: "10px",
        width: "320px",
        margin: "0 auto",
        background: "white"
      }}>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          style={{
            flex: 1,
            padding: "7px",
            borderRadius: "6px",
            border: "1px solid #999"
          }}
        />
        <button
          onClick={() => setOutput(value || "Please enter something!")}
          style={{
            padding: "7px 14px",
            border: "none",
            borderRadius: "6px",
            background: "#4f46e5",
            color: "white",
            cursor: "pointer"
          }}
        >
          {buttonText}
        </button>
      </div>

      {output && (
        <div style={{
          marginTop: "12px",
          padding: "12px",
          width: "260px",
          marginInline: "auto",
          borderRadius: "10px",
          border: "2px solid #4f46e5",
          background: "#f3f2ff",
          fontWeight: "bold"
        }}>
          {output}
        </div>
      )}
    </div>
  );
}
