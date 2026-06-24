import { useEffect, useRef } from 'react';

const SYMBOLS = [
  'const model = new ML()', 'import numpy as np', 'def train(X, y):', 'accuracy = 0.97',
  '{ }', '< />', '[ ]', '( )', '#', '//', '/**', '*/','import pandas as pd',
  'sklearn.fit()', 'torch.tensor', 'return prediction', 'async def', 'await fetch',
  '0101', '1010', '1100', '0011', 'Binary', 'Neural', 'NLP', '∑', '∇', 'λ', 'σ',
  'X.shape', 'model.predict()', 'loss.backward()', 'optimizer.step()',
];

export default function Background() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Very subtle grid */}
      <div className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: 'linear-gradient(#2563EB 1px, transparent 1px), linear-gradient(90deg, #2563EB 1px, transparent 1px)',
          backgroundSize: '80px 80px'
        }}
      />

      {/* Dot grid overlay */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle, #0F172A 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />

      {/* Floating symbols */}
      {SYMBOLS.map((sym, i) => {
        const left = (i * 37 + 11) % 92;
        const top = (i * 53 + 7) % 88;
        const delay = (i * 0.7) % 8;
        const dur = 6 + (i % 5) * 2;
        const size = 0.6 + (i % 4) * 0.15;
        const color = i % 3 === 0 ? '#D4AF37' : i % 3 === 1 ? '#2563EB' : '#0F172A';
        return (
          <div
            key={i}
            className="absolute font-mono select-none"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              fontSize: `${size}rem`,
              color,
              opacity: 0.045 + (i % 3) * 0.015,
              animation: `floatSlow ${dur}s ease-in-out ${delay}s infinite`,
              whiteSpace: 'nowrap',
            }}
          >
            {sym}
          </div>
        );
      })}

      {/* Soft gradient orbs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] opacity-[0.04]"
        style={{ background: 'radial-gradient(circle, #D4AF37, transparent 60%)', transform: 'translate(30%, -30%)' }} />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] opacity-[0.04]"
        style={{ background: 'radial-gradient(circle, #2563EB, transparent 60%)', transform: 'translate(-30%, 30%)' }} />
      <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] opacity-[0.03]"
        style={{ background: 'radial-gradient(circle, #B22222, transparent 70%)', transform: 'translate(-50%, -50%)' }} />
    </div>
  );
}
