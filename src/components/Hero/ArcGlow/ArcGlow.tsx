import "./ArcGlow.css";
import Rift from "../Rift/Rift";
import { CORE_PATH } from "../CorePath";
import { useEffect, useRef, useState } from "react";

// const CORE_PATH =
//     "M2226.9,309.03C2097.6,429.4,1974.38,509.56,1882.01,561.47C1753.15,633.89,1645.38,673.22,1578.01,697.47C1513.45,720.71,1404.8,759.28,1256.23,785.91C1163.71,802.49,1084.34,809.32,1025.12,812.24";

// const CORE_GLOW_PATH =
//     "M1025.12,812.24L1025.12,812.25C1068.64,815.49,1131.02,818.71,1206.01,817.47C1331.92,815.4,1487.59,811.64,1669.57,750.36C1720.04,733.36,1811.86,701.78,1917.57,633.47C2074.45,532.1,2157.39,417.4,2175.79,391.25C2199.07,358.17,2215.94,329.15,2226.9,309.03C2097.6,429.4,1974.38,509.56,1882.01,561.47C1753.15,633.89,1645.38,673.22,1578.01,697.47C1513.45,720.71,1404.8,759.28,1256.23,785.91C1163.71,802.49,1084.34,809.32,1025.12,812.24";

// const GLOW_PATH =
//     "M939.06,805.46C1055.81,852.11,1327.68,940.91,1646.38,860.8C1681.89,851.87,1935.03,785.26,2118.38,592.8C2209.36,513.18,2264.6,407.85,2267.71,298.13C2268,288.17,2267.93,270.54,2264.38,248.13C2264.26,248.19,2263.72,248.46,2263.6,248.52C2192.79,283.65,2072.41,315.8,1997.06,344.8C1871.33,393.24,1823.09,466.82,1616.39,552.8C1385.83,648.7,1297.05,643.54,998.39,778.13C973.2,789.48,952.6,799.08,939.06,805.46";
    
    type MouseTrack = {
    mouseX: number;
};

export default function ArcGlow({ mouseX }: MouseTrack) {
//     const pathRef = useRef<SVGPathElement | null>(null);

//     const hotspotLengthRef = useRef(0);
//     const animationRef = useRef<number | null>(null);

//     const [hotspot, setHotspot] = useState({
//         x: 1280,
//         y: 680,
//         angle: -18,
//         rx: 910,
//         ry: 520,
//         opacity: 0.75,
//     });

//     useEffect(() => {
//         const path = pathRef.current;
//         if (!path) return;

//         const length = path.getTotalLength();
//         hotspotLengthRef.current = length * 0.5;
//     }, []);

//     useEffect(() => {
//         const path = pathRef.current;
//         if (!path) return;

//         const length = path.getTotalLength();

//         const startT = 1 / 8;
//         const endT = 7 / 8;

//         const startLength = length * startT;
//         const endLength = length * endT;

//         const clampedX = Math.max(0, Math.min(1, mouseX));

//         const targetLength =
//         startLength + (endLength - startLength) * (1 - clampedX);

//     function animate() {
//         const path = pathRef.current;
//         if (!path) return;

//         const current = hotspotLengthRef.current;
//         const distance = targetLength - current;

//         // slower when far away, faster when close
//         const distanceAbs = Math.abs(distance);
//         const speed =
//             distanceAbs > 300 ? 0.025 :
//             distanceAbs > 150 ? 0.045 :
//             distanceAbs > 60 ? 0.075 :
//             0.12;

//         const nextLength = current + distance * speed;

//         hotspotLengthRef.current = nextLength;

//         const point = path.getPointAtLength(nextLength);

//         const prevPoint = path.getPointAtLength(
//             Math.max(0, nextLength - 8)
//         );

//         const nextPoint = path.getPointAtLength(
//             Math.min(length, nextLength + 8)
//         );

//         const angle =
//             Math.atan2(
//                 nextPoint.y - prevPoint.y,
//                 nextPoint.x - prevPoint.x
//             ) * (180 / Math.PI);

//         const t = nextLength / length;
//         const centreStrength = Math.sin(t * Math.PI);

//         const minRx = 350;
//         const maxRx = 550;

//         const minRy = 250;
//         const maxRy = 450;

//         const rx = minRx + (maxRx - minRx) * centreStrength;
//         const ry = minRy + (maxRy - minRy) * centreStrength;

//         const opacity = 0.25 + centreStrength * 0.5;

//         setHotspot({
//             x: point.x,
//             y: point.y,
//             angle,
//             rx,
//             ry,
//             opacity,
//         });

//         if (Math.abs(distance) > 0.5) {
//             animationRef.current = requestAnimationFrame(animate);
//         }
//     }

//     if (animationRef.current !== null) {
//         cancelAnimationFrame(animationRef.current);
//     }

//     animationRef.current = requestAnimationFrame(animate);

//     return () => {
//         if (animationRef.current !== null) {
//             cancelAnimationFrame(animationRef.current);
//         }
//     };
// }, [mouseX]);

    return (
        <svg
            className="arc-glow"
            viewBox="0 0 2557 1223"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
        >
            <defs>
                <filter id="noise">
                    <feTurbulence
                        type="fractalNoise"
                        baseFrequency="1.2"
                        numOctaves="3"
                        seed="8"
                        stitchTiles="stitch"
                    />
                    <feColorMatrix type="saturate" values="0" />
                </filter>

                <linearGradient id="arcGradient" x1="100%" y1="100%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#5D27F2"/>
                    <stop offset="28%" stop-color="#4B75FF"/>
                    <stop offset="100%" stop-color="#FE56E5"/>
                </linearGradient>

                <filter id="arcBigBlur" x="-100%" y="-100%" width="300%" height="300%">
                    <feGaussianBlur
                        stdDeviation="70" 
                    />
                </filter>

                <filter id="arcMidBlur" x="-100%" y="-100%" width="300%" height="300%">
                    <feGaussianBlur stdDeviation="60" />
                </filter>

                <filter id="arcSmallBlur" x="-100%" y="-100%" width="300%" height="300%">
                    <feGaussianBlur stdDeviation="30" />
                </filter>
            </defs>

    {/* Colour */}
                <path
                    d={CORE_PATH}
                    className="arc-ambient"
                />

                <path
                    d={CORE_PATH}
                    className="arc-colour"
                />
    
                <path
                    d={CORE_PATH}
                    className="arc-colour2"
                /> 
                
                <path
                    d={CORE_PATH}
                    className="arc-fill"
                />
{/* 
                <rect
                className="noise"
                    x="0"
                    y="0"
                    width="2557"
                    height="1223"
                /> */}

        </svg>
    );
}