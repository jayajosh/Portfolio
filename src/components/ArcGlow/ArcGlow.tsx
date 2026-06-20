import "./ArcGlow.css";
import { useEffect, useRef, useState } from "react";

const CORE_PATH =
    "M1929.33,258.33c-49.21,59.5-119.01,135.35-212,213-57.99,48.42-138.42,114.79-258,176-84.89,43.45-230.94,116.27-430,123-85.41,2.89-156.32-7.22-205-17";

const GLOW_PATH =
    "M1937.11,264.77c-46.29,91.63-111.03,172.93-183.59,245.14-38.55,38.29-80.08,75.61-123.96,108.27-49.92,37.56-104.05,69.91-160.06,97.6-160.98,83.2-350.08,122.78-529.18,85.4-40.49-8.29-80.47-19.98-118.26-36.51-11.31-5.21-8.35-22.12,4.49-22.68,49.62-1,97.8-2.73,146.76-7.93,90.61-9.24,179.91-29,265.51-59.79,65.25-23.08,127.29-52.71,188.98-84.54,38.96-19.97,77.44-41.41,114.71-64.43,43.28-26.62,85.56-55.66,127.08-85.04,63.99-44.51,126.85-91.48,188.48-139.43,20.93-16.22,41.82-32.74,63.53-48.97,4.59-3.43,11.09-2.49,14.52,2.1,2.41,3.23,2.65,7.41.99,10.8h0Z";

type MouseTrack = {
    mouseX: number;
    mouseY: number;
};

export default function ArcGlow({ mouseX, mouseY }: MouseTrack) {
    const pathRef = useRef<SVGPathElement | null>(null);

    const [hotspot, setHotspot] = useState({
        x: 1280,
        y: 680,
        angle: -18,
        rx: 910,
        ry: 520,
        opacity: 0.75,
    });

    useEffect(() => {
        const path = pathRef.current;
        if (!path) return;

        const length = path.getTotalLength();

        const target = {
            x: mouseX * 2256,
            y: mouseY * 1368,
        };

        const startT = 1 / 4;
        const endT = 3 / 4;

        const startLength = length * startT;
        const endLength = length * endT;

        let closestLength = startLength;
        let closestDistance = Infinity;


        const samples = 160;

        for (let i = 0; i <= samples; i++) {
            const currentLength =
                startLength + ((endLength - startLength) / samples) * i;
            const point = path.getPointAtLength(currentLength);

            const dx = point.x - target.x;
            const dy = point.y - target.y;
            const distance = dx * dx + dy * dy;

            if (distance < closestDistance) {
                closestDistance = distance;
                closestLength = currentLength;
            }
        }

        const point = path.getPointAtLength(closestLength);

        const nextPoint = path.getPointAtLength(
            Math.min(length, closestLength + 8)
        );

        const angle =
            Math.atan2(nextPoint.y - point.y, nextPoint.x - point.x) *
            (180 / Math.PI);

        const t = closestLength / length;

        // 0 at edges, 1 in centre
        const centreStrength = Math.sin(t * Math.PI);

        const rx = 350 + centreStrength * 560;
        const ry = 250 + centreStrength * 400;
        const opacity = 0.35 + centreStrength * 0.4;

        setHotspot({
            x: point.x,
            y: point.y,
            angle,
            rx,
            ry,
            opacity,
        });

    }, [mouseX, mouseY]);

    return (
        <svg
            className="arc-glow"
            viewBox="0 0 2256 1368"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
        >
            <defs>

                <radialGradient id="hotspotGradient">
                    <stop offset="0%" stopColor="white" stopOpacity="0.9" />
                    <stop offset="35%" stopColor="#D6D3C8" stopOpacity="0.35" />
                    <stop offset="70%" stopColor="#F24BE7" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="white" stopOpacity="0" />
                </radialGradient>

                <filter id="hotspotBlur" x="-100%" y="-100%" width="300%" height="300%">
                    <feGaussianBlur stdDeviation="5" />
                </filter>

                <linearGradient id="arcGradient" x1="100%" y1="100%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#5D27F2"/>
                    <stop offset="78%" stop-color="#FE56E5"/>
                    <stop offset="100%" stop-color="#4B75FF"/>
                </linearGradient>

                <filter id="arcBigBlur" x="-100%" y="-100%" width="300%" height="300%">
                    <feGaussianBlur stdDeviation="80" />
                </filter>

                <filter id="arcMidBlur" x="-100%" y="-100%" width="300%" height="300%">
                    <feGaussianBlur stdDeviation="30" />
                </filter>

                <filter id="arcSmallBlur" x="-100%" y="-100%" width="300%" height="300%">
                    <feGaussianBlur stdDeviation="30" />
                </filter>

                <linearGradient id="coreGradient" x1="100%" y1="000%" x2="000%" y2="100%">
                    <stop offset="0%" stop-color="#5d27f200"/>
                    <stop offset="33%" stop-color="#ffffffaa"/>
                    <stop offset="66%" stop-color="#ffffffaa"/>
                    <stop offset="100%" stop-color="#ffffff00"/>
                </linearGradient>

                <filter id="coreUnderBlur" x="-100%" y="-100%" width="400%" height="400%">
                    <feGaussianBlur stdDeviation="25" />
                </filter>

                <mask id="underMask">

                    <path
                        d={CORE_PATH}
                        stroke="white"
                        stroke-width="220"
                        stroke-linecap="round"
                        fill="none"
                        transform="translate(0 20)"
                    />
                </mask>
            </defs>

{/* Colour */}
            <path
                d={GLOW_PATH}
                className="arc-ambient"
            />

            <path
                d={GLOW_PATH}
                className="arc-colour"
            />
 
             <path
                d={CORE_PATH}
                className="arc-colour2"
            />

{/* Core */}
            <path
                d={CORE_PATH}
                className="arc-core"
            /> 

            <path 
                d={CORE_PATH}
                className="arc-core-underblur"

                mask="url(#underMask)"
                // <rect
                //     x="0"
                //     y="500"
                //     width="2500"
                //     height="1000"
                // />
            />

            <path
                ref={pathRef}
                d={CORE_PATH}
                fill="none"
                stroke="transparent"
                strokeWidth="1"
            />


            <ellipse
                className="hotspot"
                cx={hotspot.x}
                cy={hotspot.y+25}
                rx={hotspot.rx}
                ry={hotspot.ry+25}
                opacity={hotspot.opacity}
                transform={`rotate(${hotspot.angle} ${hotspot.x} ${hotspot.y})`}
            /> 
        </svg>
    );
}