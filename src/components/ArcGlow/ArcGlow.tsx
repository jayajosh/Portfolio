import "./ArcGlow.css";
import { useEffect, useRef, useState } from "react";

const CORE_PATH =
    "M2214.82,328.74c-179.55,144.12-342.46,243.03-463.79,308.62-235.23,127.17-364.67,156.43-420.69,167.24-105.59,20.37-195.42,22.48-256.9,20.69";

const GLOW_PATH =
    "M831.82,774.78c18.56-5.26,37.65-8.9,56.6-12.26,53.91-9.32,107.95-13.04,160.7-26.76,52.05-12.55,102.3-30.05,151.63-50.23,19.72-7.99,39.95-16.87,59.19-25.59,12.67-5.8,25.48-11.56,37.69-18.08,2.73-1.45,7.54-3.81,10.39-5.23,18.32-9.47,37.03-19.35,55.36-28.85,4.63-2.31,10.86-5.54,15.46-7.91,4.89-2.44,10.82-5.37,15.67-7.87,64.3-32.69,135.88-61.32,202.51-90.64,55.06-24.01,111.64-49.65,166.41-74.23,135.15-60.98,278.36-125.42,413.56-187.88,50.62-23.4,102.7-47.44,154.62-70.01,17.79-7.69,35.76-15.39,54.49-22.58,10.51-4.11,22.39,1.13,26.43,11.68,1.87,4.86,1.73,10.04.01,14.55-7.23,18.97-15.5,37.14-24.21,55.06-34.91,71.13-77.9,137.94-126.34,200.45-90.83,116.09-200.1,217.12-319.07,303.84-75.29,54.78-155.73,104.85-238.83,146.99-88.76,45.9-185.44,77.68-285.53,86.28-33.38,2.92-67.44,3.43-100.81.99-52.39-3.76-103.99-12.69-155.16-23.61-64.98-14.08-127.53-30.91-190.71-49.73-52.53-15.1-105-33.44-149.92-65.62-19.98-14.57-14.11-46.43,9.85-52.74h0Z";

    type MouseTrack = {
    mouseX: number;
};

export default function ArcGlow({ mouseX }: MouseTrack) {
    const pathRef = useRef<SVGPathElement | null>(null);

    const hotspotLengthRef = useRef(0);
    const animationRef = useRef<number | null>(null);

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
        hotspotLengthRef.current = length * 0.5;
    }, []);

    useEffect(() => {
        const path = pathRef.current;
        if (!path) return;

        const length = path.getTotalLength();

        const startT = 1 / 8;
        const endT = 7 / 8;

        const startLength = length * startT;
        const endLength = length * endT;

        const clampedX = Math.max(0, Math.min(1, mouseX));

        const targetLength =
        startLength + (endLength - startLength) * (1 - clampedX);

    function animate() {
        const path = pathRef.current;
        if (!path) return;

        const current = hotspotLengthRef.current;
        const distance = targetLength - current;

        // slower when far away, faster when close
        const distanceAbs = Math.abs(distance);
        const speed =
            distanceAbs > 300 ? 0.025 :
            distanceAbs > 150 ? 0.045 :
            distanceAbs > 60 ? 0.075 :
            0.12;

        const nextLength = current + distance * speed;

        hotspotLengthRef.current = nextLength;

        const point = path.getPointAtLength(nextLength);

        const prevPoint = path.getPointAtLength(
            Math.max(0, nextLength - 8)
        );

        const nextPoint = path.getPointAtLength(
            Math.min(length, nextLength + 8)
        );

        const angle =
            Math.atan2(
                nextPoint.y - prevPoint.y,
                nextPoint.x - prevPoint.x
            ) * (180 / Math.PI);

        const t = nextLength / length;
        const centreStrength = Math.sin(t * Math.PI);

        const minRx = 250;
        const maxRx = 550;

        const minRy = 100;
        const maxRy = 450;

        const rx = minRx + (maxRx - minRx) * centreStrength;
        const ry = minRy + (maxRy - minRy) * centreStrength;

        const opacity = 0.25 + centreStrength * 0.5;

        setHotspot({
            x: point.x,
            y: point.y,
            angle,
            rx,
            ry,
            opacity,
        });

        if (Math.abs(distance) > 0.5) {
            animationRef.current = requestAnimationFrame(animate);
        }
    }

    if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
    }

    animationRef.current = requestAnimationFrame(animate);

    return () => {
        if (animationRef.current !== null) {
            cancelAnimationFrame(animationRef.current);
        }
    };
}, [mouseX]);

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

                <radialGradient id="hotspotGradient">
                    <stop offset="0%" stopColor="white" stopOpacity="0.9" />
                    <stop offset="35%" stopColor="#D6D3C8" stopOpacity="0.35" />
                    <stop offset="70%" stopColor="#F24BE7" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="white" stopOpacity="0" />
                </radialGradient>

                <filter id="hotspotBlur" x="-200%" y="-200%" width="900%" height="300%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
                </filter>

                <linearGradient id="arcGradient" x1="100%" y1="100%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#5D27F2"/>
                    <stop offset="28%" stop-color="#4B75FF"/>
                    <stop offset="100%" stop-color="#FE56E5"/>
                </linearGradient>

                <filter id="arcBigBlur" x="-100%" y="-100%" width="300%" height="300%">
                    <feGaussianBlur
                        stdDeviation="80" 
                    />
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

                <filter id="coreBlur" x="-100%" y="-100%" width="400%" height="400%">
                    <feGaussianBlur stdDeviation="2.5" />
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