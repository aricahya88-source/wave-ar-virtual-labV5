import { useMemo, useState } from "react";
import type { Lab, LabId, LabParameters } from "../types/lab";
import { defaultParameters } from "../data/defaultParameters";
import { ParameterSlider } from "./ParameterSlider";
import { wavelengthToHex } from "../utils/visibleLight";
import {
  calculateDiffractionFirstMinimumMm,
  calculateInterferenceFringeSpacingMm,
  calculateMalusIntensityPercent,
  calculatePolarizedAfterFirstFilterPercent,
  calculateRefractionAngle,
  degToRad,
  normalizeAngleDifferenceDeg,
  radToDeg
} from "../engine/waveMath";

type SliderConfig = {
  key: keyof LabParameters;
  label: string;
  min: number;
  max: number;
  step: number;
  unit?: string;
  precision?: number;
};

const sliderConfigs: Record<LabId, SliderConfig[]> = {
  reflection: [
    { key: "wavelengthNm", label: "Panjang gelombang", min: 380, max: 750, step: 1, unit: "nm" },
    { key: "incidentAngleDeg", label: "Sudut datang", min: 5, max: 80, step: 1, unit: "°" },
    { key: "mirrorWidthCm", label: "Panjang bidang cermin", min: 10, max: 60, step: 1, unit: "cm" }
  ],
  refraction: [
    { key: "wavelengthNm", label: "Panjang gelombang", min: 380, max: 750, step: 1, unit: "nm" },
    { key: "incidentAngleDeg", label: "Sudut datang", min: 5, max: 80, step: 1, unit: "°" },
    { key: "refractiveIndex1", label: "Indeks bias n₁", min: 1, max: 2.5, step: 0.01, precision: 2 },
    { key: "refractiveIndex2", label: "Indeks bias n₂", min: 1, max: 2.5, step: 0.01, precision: 2 }
  ],
  interference: [
    { key: "wavelengthNm", label: "Panjang gelombang", min: 380, max: 750, step: 1, unit: "nm" },
    { key: "slitSeparationMm", label: "Jarak dua celah", min: 0.05, max: 1, step: 0.01, precision: 2, unit: "mm" },
    { key: "screenDistanceM", label: "Jarak layar", min: 0.2, max: 2, step: 0.05, precision: 2, unit: "m" }
  ],
  diffraction: [
    { key: "wavelengthNm", label: "Panjang gelombang", min: 380, max: 750, step: 1, unit: "nm" },
    { key: "slitWidthUm", label: "Lebar celah", min: 20, max: 300, step: 5, unit: "µm" },
    { key: "screenDistanceM", label: "Jarak layar", min: 0.2, max: 2, step: 0.05, precision: 2, unit: "m" }
  ],
  polarization: [
    { key: "wavelengthNm", label: "Panjang gelombang", min: 380, max: 750, step: 1, unit: "nm" },
    { key: "polarizerAxisDeg", label: "Sumbu filter", min: 0, max: 180, step: 1, unit: "°" },
    { key: "analyzerAngleDeg", label: "Sudut analisator", min: 0, max: 180, step: 1, unit: "°" },
    { key: "initialIntensityPercent", label: "Intensitas sumber", min: 10, max: 100, step: 1, unit: "%" }
  ]
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function pointFromAngle(originX: number, originY: number, angleDegFromVertical: number, length: number, direction: 1 | -1) {
  const rad = degToRad(angleDegFromVertical);
  return {
    x: originX + Math.sin(rad) * length * direction,
    y: originY - Math.cos(rad) * length
  };
}

function LineArrow({ x1, y1, x2, y2, color, dashed = false }: { x1: number; y1: number; x2: number; y2: number; color: string; dashed?: boolean }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="8" strokeLinecap="round" strokeDasharray={dashed ? "16 12" : undefined} markerEnd={`url(#arrow-${color.replace("#", "")})`} />;
}

function CommonSvgDefs({ color }: { color: string }) {
  const clean = color.replace("#", "");
  return (
    <defs>
      {["ef4444", "2563eb", "22c55e", "facc15", "ffffff", clean].map((value) => (
        <marker key={value} id={`arrow-${value}`} markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
          <path d="M0,0 L0,6 L9,3 z" fill={`#${value}`} />
        </marker>
      ))}
      <linearGradient id="waterGradient" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stopColor="#74c0fc" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.2" />
      </linearGradient>
      <linearGradient id="screenGlow" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0%" stopColor="#101827" />
        <stop offset="50%" stopColor={color} stopOpacity="0.95" />
        <stop offset="100%" stopColor="#101827" />
      </linearGradient>
    </defs>
  );
}

function DataPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="concept-pill">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function Reflection2D({ params, color }: { params: LabParameters; color: string }) {
  const cx = 460;
  const cy = 300;
  const angle = params.incidentAngleDeg;
  const incomingStart = pointFromAngle(cx, cy, angle, 210, -1);
  const reflectedEnd = pointFromAngle(cx, cy, angle, 210, 1);
  const mirrorHalf = clamp(params.mirrorWidthCm * 5, 130, 300);

  return (
    <>
      <svg className="concept-svg" viewBox="0 0 920 520" role="img" aria-label="Simulasi 2D pemantulan cahaya">
        <CommonSvgDefs color={color} />
        <rect x="0" y="0" width="920" height="520" rx="24" className="concept-svg-bg" />
        <line x1={cx} y1="85" x2={cx} y2="405" className="concept-normal" />
        <line x1={cx - mirrorHalf} y1={cy} x2={cx + mirrorHalf} y2={cy} className="concept-mirror" />
        {Array.from({ length: 18 }).map((_, index) => {
          const x = cx - mirrorHalf + index * (mirrorHalf * 2 / 17);
          return <line key={x} x1={x} y1={cy + 9} x2={x - 22} y2={cy + 34} className="concept-hatch" />;
        })}
        <LineArrow x1={incomingStart.x} y1={incomingStart.y} x2={cx} y2={cy} color="#ef4444" />
        <LineArrow x1={cx} y1={cy} x2={reflectedEnd.x} y2={reflectedEnd.y} color="#2563eb" />
        <path d={`M ${cx - 80} ${cy - 6} A 82 82 0 0 1 ${cx - Math.sin(degToRad(angle)) * 82} ${cy - Math.cos(degToRad(angle)) * 82}`} fill="none" stroke="#ef4444" strokeWidth="5" />
        <path d={`M ${cx + Math.sin(degToRad(angle)) * 82} ${cy - Math.cos(degToRad(angle)) * 82} A 82 82 0 0 1 ${cx + 80} ${cy - 6}`} fill="none" stroke="#2563eb" strokeWidth="5" />
        <text x="155" y="130" className="concept-label">sinar datang</text>
        <text x="640" y="130" className="concept-label">sinar pantul</text>
        <text x="490" y="110" className="concept-label">garis normal</text>
        <text x="330" y="245" className="concept-label red">θᵢ = {angle.toFixed(0)}°</text>
        <text x="512" y="245" className="concept-label blue">θᵣ = {angle.toFixed(0)}°</text>
        <text x="330" y="455" className="concept-formula">Hukum pemantulan: θᵢ = θᵣ</text>
      </svg>
      <div className="concept-data-grid">
        <DataPill label="Sudut datang" value={`${angle.toFixed(0)}°`} />
        <DataPill label="Sudut pantul" value={`${angle.toFixed(0)}°`} />
        <DataPill label="Panjang cermin" value={`${params.mirrorWidthCm.toFixed(0)} cm`} />
      </div>
    </>
  );
}

function Refraction2D({ params, color }: { params: LabParameters; color: string }) {
  const cx = 430;
  const cy = 245;
  const theta1 = params.incidentAngleDeg;
  const theta1Rad = degToRad(theta1);
  const theta2Rad = calculateRefractionAngle(theta1, params.refractiveIndex1, params.refractiveIndex2);
  const tir = theta2Rad === null;
  const theta2Deg = theta2Rad === null ? theta1 : radToDeg(theta2Rad);
  const incomingLength = 205;
  const outgoingLength = 190;
  const incomingStart = {
    x: cx - Math.sin(theta1Rad) * incomingLength,
    y: cy - Math.cos(theta1Rad) * incomingLength
  };
  const refractedEnd = theta2Rad === null ? null : {
    x: cx + Math.sin(theta2Rad) * outgoingLength,
    y: cy + Math.cos(theta2Rad) * outgoingLength
  };
  const reflectedEnd = {
    x: cx + Math.sin(theta1Rad) * outgoingLength,
    y: cy - Math.cos(theta1Rad) * outgoingLength
  };
  const arcRadiusTop = 74;
  const arcRadiusBottom = 70;
  const incidentArcEnd = {
    x: cx - Math.sin(theta1Rad) * arcRadiusTop,
    y: cy - Math.cos(theta1Rad) * arcRadiusTop
  };
  const refractedArcEnd = theta2Rad === null ? null : {
    x: cx + Math.sin(theta2Rad) * arcRadiusBottom,
    y: cy + Math.cos(theta2Rad) * arcRadiusBottom
  };

  return (
    <>
      <svg className="concept-svg" viewBox="0 0 920 520" role="img" aria-label="Simulasi 2D pembiasan cahaya">
        <CommonSvgDefs color={color} />
        <rect x="0" y="0" width="920" height="520" rx="24" className="concept-svg-bg" />
        <rect x="0" y={cy} width="920" height={520 - cy} fill="url(#waterGradient)" />
        <line x1="70" y1={cy} x2="850" y2={cy} className="concept-boundary" />
        <line x1={cx} y1="70" x2={cx} y2="450" className="concept-normal" />
        <LineArrow x1={incomingStart.x} y1={incomingStart.y} x2={cx} y2={cy} color="#ef4444" />
        {tir ? (
          <LineArrow x1={cx} y1={cy} x2={reflectedEnd.x} y2={reflectedEnd.y} color="#facc15" />
        ) : refractedEnd ? (
          <LineArrow x1={cx} y1={cy} x2={refractedEnd.x} y2={refractedEnd.y} color="#22c55e" />
        ) : null}
        <path d={`M ${cx} ${cy - arcRadiusTop} A ${arcRadiusTop} ${arcRadiusTop} 0 0 0 ${incidentArcEnd.x} ${incidentArcEnd.y}`} fill="none" stroke="#2563eb" strokeWidth="5" />
        {!tir && refractedArcEnd ? (
          <path d={`M ${cx} ${cy + arcRadiusBottom} A ${arcRadiusBottom} ${arcRadiusBottom} 0 0 0 ${refractedArcEnd.x} ${refractedArcEnd.y}`} fill="none" stroke="#22c55e" strokeWidth="5" />
        ) : null}
        <text x="92" y="112" className="concept-label">medium 1</text>
        <text x="92" y="140" className="concept-sub-label">n₁ = {params.refractiveIndex1.toFixed(2)}</text>
        <text x="92" y="330" className="concept-label">medium 2</text>
        <text x="92" y="358" className="concept-sub-label">n₂ = {params.refractiveIndex2.toFixed(2)}</text>
        <text x="138" y="104" className="concept-label">sinar datang</text>
        {!tir && <text x="544" y="390" className="concept-label green">sinar bias</text>}
        {tir && <text x="560" y="118" className="concept-warning">sinar pantul internal</text>}
        <text x="462" y="90" className="concept-label">garis normal</text>
        <text x="486" y="180" className="concept-label">θ₁ = {theta1.toFixed(0)}°</text>
        {!tir && <text x="485" y="352" className="concept-label green">θ₂ ≈ {theta2Deg.toFixed(1)}°</text>}
        <text x="585" y="455" className="concept-formula">n₁ sin θ₁ = n₂ sin θ₂</text>
        {tir && <text x="488" y="318" className="concept-warning">Pemantulan internal total, sinar bias tidak terbentuk</text>}
      </svg>
      <div className="concept-data-grid">
        <DataPill label="Sudut datang" value={`${theta1.toFixed(0)}°`} />
        <DataPill label="Sudut bias" value={tir ? "tidak terbentuk" : `${theta2Deg.toFixed(1)}°`} />
        <DataPill label="Arah sinar" value={tir ? "dipantulkan total" : params.refractiveIndex2 > params.refractiveIndex1 ? "mendekati normal" : "menjauhi normal"} />
      </div>
    </>
  );
}

function Interference2D({ params, color }: { params: LabParameters; color: string }) {
  const fringeSpacing = calculateInterferenceFringeSpacingMm(params.wavelengthNm, params.screenDistanceM, params.slitSeparationMm);
  const screenX = 760;
  const centerY = 260;
  const spacingPx = clamp(fringeSpacing * 7, 14, 74);
  const slitGap = clamp(params.slitSeparationMm * 150, 16, 120);
  const fringes = Array.from({ length: 13 }).map((_, index) => index - 6);

  return (
    <>
      <svg className="concept-svg" viewBox="0 0 920 520" role="img" aria-label="Simulasi 2D interferensi cahaya">
        <CommonSvgDefs color={color} />
        <rect x="0" y="0" width="920" height="520" rx="24" className="concept-svg-bg" />
        <circle cx="95" cy={centerY} r="28" fill={color} opacity="0.9" />
        <LineArrow x1={125} y1={centerY} x2={280} y2={centerY} color={color} />
        <rect x="310" y="100" width="22" height="320" rx="8" className="concept-solid" />
        <rect x="302" y={centerY - slitGap / 2 - 8} width="38" height="16" rx="4" fill="#f8fafc" />
        <rect x="302" y={centerY + slitGap / 2 - 8} width="38" height="16" rx="4" fill="#f8fafc" />
        {[0, 1, 2, 3, 4].map((index) => (
          <circle key={`wave-a-${index}`} cx="330" cy={centerY - slitGap / 2} r={38 + index * 42} className="concept-wave blue-stroke" />
        ))}
        {[0, 1, 2, 3, 4].map((index) => (
          <circle key={`wave-b-${index}`} cx="330" cy={centerY + slitGap / 2} r={38 + index * 42} className="concept-wave red-stroke" />
        ))}
        {[-2, -1, 0, 1, 2].map((order) => {
          const y = centerY + order * spacingPx;
          return (
            <g key={order}>
              <line x1="330" y1={centerY - slitGap / 2} x2={screenX} y2={y} className="concept-ray-dashed blue-stroke" />
              <line x1="330" y1={centerY + slitGap / 2} x2={screenX} y2={y} className="concept-ray-dashed red-stroke" />
            </g>
          );
        })}
        <rect x={screenX} y="80" width="36" height="360" rx="10" className="concept-screen" />
        {fringes.map((order) => {
          const y = centerY + order * spacingPx;
          if (y < 95 || y > 425) return null;
          const opacity = 1 / (1 + Math.abs(order) * 0.35);
          return <rect key={order} x={screenX - 2} y={y - 7} width="40" height="14" rx="7" fill={color} opacity={opacity} />;
        })}
        <text x="58" y="212" className="concept-label">sumber</text>
        <text x="290" y="82" className="concept-label">dua celah</text>
        <text x="730" y="62" className="concept-label">layar</text>
        <text x="500" y="455" className="concept-formula">Δy = λL / d</text>
      </svg>
      <div className="concept-data-grid">
        <DataPill label="Jarak frinji" value={`${fringeSpacing.toFixed(2)} mm`} />
        <DataPill label="Jarak celah" value={`${params.slitSeparationMm.toFixed(2)} mm`} />
        <DataPill label="Jarak layar" value={`${params.screenDistanceM.toFixed(2)} m`} />
      </div>
    </>
  );
}

function Diffraction2D({ params, color }: { params: LabParameters; color: string }) {
  const firstMinimum = calculateDiffractionFirstMinimumMm(params.wavelengthNm, params.screenDistanceM, params.slitWidthUm);
  const spread = clamp(firstMinimum * 10, 22, 145);
  const screenX = 775;
  const centerY = 260;
  const slitHeight = clamp(params.slitWidthUm * 0.42, 18, 132);
  const stripeCount = 13;

  return (
    <>
      <svg className="concept-svg" viewBox="0 0 920 520" role="img" aria-label="Simulasi 2D difraksi cahaya">
        <CommonSvgDefs color={color} />
        <rect x="0" y="0" width="920" height="520" rx="24" className="concept-svg-bg" />
        {[0, 1, 2, 3, 4, 5].map((index) => <line key={index} x1={90 + index * 32} y1="145" x2={90 + index * 32} y2="375" className="concept-wave-line" />)}
        <LineArrow x1={80} y1={centerY} x2={300} y2={centerY} color={color} />
        <rect x="330" y="90" width="26" height={(360 - slitHeight) / 2} rx="7" className="concept-solid" />
        <rect x="330" y={centerY + slitHeight / 2} width="26" height={(360 - slitHeight) / 2} rx="7" className="concept-solid" />
        {[0, 1, 2, 3, 4, 5].map((index) => <circle key={index} cx="356" cy={centerY} r={32 + index * 44} className="concept-wave blue-stroke" />)}
        <line x1="356" y1={centerY} x2={screenX} y2={centerY - spread} className="concept-ray-dashed" />
        <line x1="356" y1={centerY} x2={screenX} y2={centerY + spread} className="concept-ray-dashed" />
        <line x1="356" y1={centerY} x2={screenX} y2={centerY} className="concept-ray-dashed" />
        <rect x={screenX} y="80" width="38" height="360" rx="10" className="concept-screen" />
        {Array.from({ length: stripeCount }).map((_, index) => {
          const order = index - Math.floor(stripeCount / 2);
          const y = centerY + order * spread;
          if (y < 95 || y > 425) return null;
          const isCenter = order === 0;
          const opacity = isCenter ? 1 : 0.7 / (1 + Math.abs(order));
          const height = isCenter ? 34 : 13;
          return <rect key={order} x={screenX - 2} y={y - height / 2} width="42" height={height} rx="8" fill={color} opacity={opacity} />;
        })}
        <text x="72" y="115" className="concept-label">gelombang datang</text>
        <text x="300" y="73" className="concept-label">celah</text>
        <text x="465" y="122" className="concept-label">gelombang menyebar</text>
        <text x="735" y="62" className="concept-label">layar</text>
        <text x="505" y="455" className="concept-formula">a sin θ = mλ</text>
      </svg>
      <div className="concept-data-grid">
        <DataPill label="Minimum pertama" value={`${firstMinimum.toFixed(2)} mm`} />
        <DataPill label="Lebar celah" value={`${params.slitWidthUm.toFixed(0)} µm`} />
        <DataPill label="Efek visual" value={params.slitWidthUm < 80 ? "lebih menyebar" : "lebih sempit"} />
      </div>
    </>
  );
}

function polarizationPath(startX: number, endX: number, centerY: number, amplitude: number, phase = 0) {
  const points: string[] = [];
  const count = 70;
  for (let i = 0; i <= count; i += 1) {
    const t = i / count;
    const x = startX + (endX - startX) * t;
    const y = centerY + Math.sin(t * Math.PI * 8 + phase) * amplitude;
    points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return points.join(" ");
}

function Polarization2D({ params, color }: { params: LabParameters; color: string }) {
  const relativeAngle = normalizeAngleDifferenceDeg(params.polarizerAxisDeg, params.analyzerAngleDeg);
  const afterPolarizer = calculatePolarizedAfterFirstFilterPercent(params.initialIntensityPercent);
  const afterAnalyzer = calculateMalusIntensityPercent(params.initialIntensityPercent, params.polarizerAxisDeg, params.analyzerAngleDeg);
  const amplitude = clamp(Math.sqrt(afterAnalyzer / 100) * 44, 4, 44);
  const meterHeight = clamp(afterAnalyzer * 2.3, 6, 230);

  return (
    <>
      <svg className="concept-svg" viewBox="0 0 920 520" role="img" aria-label="Simulasi 2D polarisasi cahaya">
        <CommonSvgDefs color={color} />
        <rect x="0" y="0" width="920" height="520" rx="24" className="concept-svg-bg" />
        <LineArrow x1={68} y1={260} x2={810} y2={260} color={color} />
        {[0, 45, 90, 135].map((angle) => (
          <line key={angle} x1="112" y1="260" x2={112 + Math.cos(degToRad(angle)) * 70} y2={260 + Math.sin(degToRad(angle)) * 70} stroke={color} strokeWidth="5" strokeLinecap="round" />
        ))}
        <ellipse cx="320" cy="260" rx="38" ry="118" className="concept-filter" />
        <g transform={`rotate(${params.polarizerAxisDeg} 320 260)`}>
          <line x1="320" y1="152" x2="320" y2="368" className="concept-axis" />
          {[-45, -25, -5, 15, 35, 55].map((x) => <line key={x} x1={320 + x} y1="170" x2={320 + x} y2="350" className="concept-filter-line" />)}
        </g>
        <polyline points={polarizationPath(360, 555, 260, 40)} fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="600" cy="260" rx="38" ry="118" className="concept-filter analyzer" />
        <g transform={`rotate(${params.analyzerAngleDeg} 600 260)`}>
          <line x1="600" y1="152" x2="600" y2="368" className="concept-axis" />
          {[-45, -25, -5, 15, 35, 55].map((x) => <line key={x} x1={600 + x} y1="170" x2={600 + x} y2="350" className="concept-filter-line" />)}
        </g>
        <polyline points={polarizationPath(640, 790, 260, amplitude, 0.4)} fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" opacity={0.45 + afterAnalyzer / 180} />
        <rect x="830" y="145" width="36" height="230" rx="12" className="concept-meter-frame" />
        <rect x="835" y={375 - meterHeight} width="26" height={meterHeight} rx="8" fill={color} opacity="0.85" />
        <text x="78" y="140" className="concept-label">tidak terpolarisasi</text>
        <text x="250" y="420" className="concept-label">filter</text>
        <text x="548" y="420" className="concept-label">analisator</text>
        <text x="680" y="150" className="concept-label">θ = {relativeAngle.toFixed(0)}°</text>
        <text x="370" y="455" className="concept-formula">I₂ = I₁ cos² θ</text>
      </svg>
      <div className="concept-data-grid">
        <DataPill label="I awal" value={`${params.initialIntensityPercent.toFixed(0)}%`} />
        <DataPill label="I₁ setelah filter" value={`${afterPolarizer.toFixed(1)}%`} />
        <DataPill label="I₂ setelah analisator" value={`${afterAnalyzer.toFixed(1)}%`} />
      </div>
    </>
  );
}

function ConceptDrawing({ labId, params, color }: { labId: LabId; params: LabParameters; color: string }) {
  if (labId === "reflection") return <Reflection2D params={params} color={color} />;
  if (labId === "refraction") return <Refraction2D params={params} color={color} />;
  if (labId === "interference") return <Interference2D params={params} color={color} />;
  if (labId === "diffraction") return <Diffraction2D params={params} color={color} />;
  return <Polarization2D params={params} color={color} />;
}

export function ConceptSimulation2D({ lab }: { lab: Lab }) {
  const [parameters, setParameters] = useState<LabParameters>(defaultParameters);
  const laserColor = useMemo(() => wavelengthToHex(parameters.wavelengthNm), [parameters.wavelengthNm]);
  const sliders = sliderConfigs[lab.id];

  function updateParameter(key: keyof LabParameters, value: number) {
    setParameters((current) => ({ ...current, [key]: value }));
  }

  return (
    <article className="concept-simulation-card">
      <div className="concept-simulation-heading">
        <div>
          <p className="eyebrow">Konsep 2D Interaktif</p>
          <h3>{lab.title}</h3>
          <p>Geser slider untuk melihat hubungan antara variabel dan perubahan arah, pola, atau intensitas cahaya secara langsung.</p>
        </div>
        <button type="button" className="ghost-button" onClick={() => setParameters(defaultParameters)}>Reset Konsep</button>
      </div>

      <div className="concept-simulation-layout">
        <div className="concept-visual-panel">
          <ConceptDrawing labId={lab.id} params={parameters} color={laserColor} />
        </div>

        <div className="concept-control-panel">
          <strong>Ubah variabel konsep</strong>
          {sliders.map((slider) => (
            <ParameterSlider
              key={slider.key}
              label={slider.label}
              value={parameters[slider.key]}
              min={slider.min}
              max={slider.max}
              step={slider.step}
              unit={slider.unit}
              precision={slider.precision}
              onChange={(value) => updateParameter(slider.key, value)}
            />
          ))}
        </div>
      </div>
    </article>
  );
}
