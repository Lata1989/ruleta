"use client";

import { useState } from "react";

export default function SimpleRoulette() {
  const [total, setTotal] = useState("");
  const [numbers, setNumbers] = useState<number[]>([]);
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [deleteValue, setDeleteValue] = useState("");

  const start = () => {
    const n = Number(total);
    if (n < 2 || n > 200) {
      alert("Ingresá un número entre 2 y 200");
      return;
    }
    setNumbers(Array.from({ length: n }, (_, i) => i + 1));
    setRotation(0);
  };

  const spin = () => {
    if (isSpinning || numbers.length === 0) return;

    const index = Math.floor(Math.random() * numbers.length);
    const anglePer = 360 / numbers.length;
    const target = anglePer * index + anglePer / 2;

    const finalRot = rotation + 5 * 360 - target;

    setIsSpinning(true);
    setRotation(finalRot);

    setTimeout(() => {
      setIsSpinning(false);
    }, 5000);
  };

  const removeNumber = () => {
    const n = Number(deleteValue);
    if (!numbers.includes(n)) {
      alert("Ese número no existe");
      return;
    }
    setNumbers(numbers.filter((x) => x !== n));
    setDeleteValue("");
  };

  // 🎨 Colores pastel
  const pastelColors = [
    "#FFB3BA", "#FFDFBA", "#FFFFBA", "#BAFFC9", "#BAE1FF",
    "#E3BAFF", "#FFD6E8", "#D6FFD3", "#FFF2BA", "#BAD9FF"
  ];

  const renderSegments = () => {
    if (numbers.length === 0) return null;

    const anglePer = 360 / numbers.length;
    const radius = 250; // 🔥 Más grande
    const cx = 250;
    const cy = 250;

    return numbers.map((num, i) => {
      const start = i * anglePer;
      const end = start + anglePer;

      const a = (deg: number) => {
        const r = (deg - 90) * (Math.PI / 180);
        return {
          x: cx + radius * Math.cos(r),
          y: cy + radius * Math.sin(r),
        };
      };

      const p1 = a(start);
      const p2 = a(end);

      const path = `
        M ${cx} ${cy}
        L ${p1.x} ${p1.y}
        A ${radius} ${radius} 0 0 1 ${p2.x} ${p2.y}
        Z
      `;

      const textAngle = start + anglePer / 2;
      const tr = (textAngle - 90) * (Math.PI / 180);

      const tx = cx + radius * 0.60 * Math.cos(tr);
      const ty = cy + radius * 0.60 * Math.sin(tr);

      return (
        <g key={num}>
          <path
            d={path}
            fill={pastelColors[i % pastelColors.length]}
            stroke="#333"
          />

          <text
            x={tx}
            y={ty}
            textAnchor="middle"
            fontSize={numbers.length > 40 ? 14 : 24}  // 🔥 Números más grandes
            fill="#000"
            transform={`rotate(${textAngle}, ${tx}, ${ty})`}
          >
            {num}
          </text>
        </g>
      );
    });
  };

  return (
    <div className="p-6 flex flex-col items-center gap-6 bg-white text-black min-h-screen">

      <h1 className="text-3xl font-bold">Ruleta</h1>

      {/* Inicio */}
      {numbers.length === 0 && (
        <div className="flex gap-3">
          <input
            type="number"
            value={total}
            onChange={(e) => setTotal(e.target.value)}
            placeholder="Cantidad"
            className="border p-2 rounded text-black placeholder-gray-700 bg-white"
          />
          <button
            onClick={start}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Iniciar
          </button>
        </div>
      )}

      {numbers.length > 0 && (
        <>
          {/* Triángulo indicador corregido */}
          <svg width="50" height="50">
            <polygon points="25,45 5,5 45,5" fill="red" />
          </svg>

          {/* 🔥 Ruleta más grande */}
          <svg
            viewBox="0 0 500 500"
            className="w-[450px] h-[450px] rounded-full shadow-lg"
            style={{
              transform: `rotate(${rotation}deg)`,
              transition: isSpinning ? "transform 5s ease-out" : "none",
            }}
          >
            {renderSegments()}
            <circle cx="250" cy="250" r="70" fill="#555" />
          </svg>

          <button
            onClick={spin}
            disabled={isSpinning}
            className="bg-green-600 text-white px-5 py-2 rounded font-bold"
          >
            Girar
          </button>

          {/* eliminar */}
          <div className="flex gap-3">
            <input
              type="number"
              value={deleteValue}
              onChange={(e) => setDeleteValue(e.target.value)}
              placeholder="Número"
              className="border p-2 rounded text-black placeholder-gray-700 bg-white"
            />
            <button
              onClick={removeNumber}
              className="bg-red-600 text-white px-4 py-2 rounded"
            >
              Eliminar
            </button>
          </div>
        </>
      )}
    </div>
  );
}
