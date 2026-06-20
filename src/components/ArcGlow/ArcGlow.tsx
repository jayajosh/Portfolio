import "./ArcGlow.css";
import { useEffect, useRef, useState } from "react";

const CORE_PATH =
    "M2214.82,328.74c-179.55,144.12-342.46,243.03-463.79,308.62-235.23,127.17-364.67,156.43-420.69,167.24-105.59,20.37-195.42,22.48-256.9,20.69";

const CORE_GLOW_PATH =
    "M2214.82,328.74c-179.55,144.12-342.46,243.03-463.79,308.62-235.23,127.17-364.67,156.43-420.69,167.24-105.59,20.37-195.42,22.48-256.9,20.69l-8.34-.27c-19.75,6-40.81,12.35-56.98,17.05l-.02.75c14.78,5.19,29.91,9.14,45.08,12.62,49.31,11.09,99.6,17.02,150.12,19.29,47.5,2.03,95,.62,142.32-5.69,4.42-.52,11.99-.96,16.24-1.37,162.89-13.67,318.46-76.04,457.9-158.98,78.68-48.07,152.49-105.16,221.13-165.94,71.33-63.59,138.05-132.44,196.48-208.33,16.54-21.64,32.3-43.45,46.59-66.83l-69.13,61.14Z";

const GLOW_PATH =
    "M2284.18,267.24c-14.35,23.52-30.19,45.44-46.82,67.2-58.44,75.89-125.15,144.74-196.48,208.33-68.64,60.77-142.45,117.86-221.13,165.94-139.43,82.94-295.01,145.32-457.9,158.98-4.25.41-11.81.85-16.24,1.37-47.32,6.31-94.82,7.72-142.32,5.69-50.52-2.27-100.81-8.2-150.12-19.29-15.17-3.47-30.3-7.42-45.08-12.62,0,0,.02-.75.02-.75,25.16-7.32,62.19-18.62,87.63-26.4,69.82-21.74,139.31-43.37,206.77-70.77,144.56-59.47,283.21-131.22,422.46-202.64,168.72-91.5,335.74-187.53,514.81-259.25,14.5-5.75,29.03-11.37,43.92-16.37,0,0,.47.58.47.58h0Z";
    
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

        const minRx = 350;
        const maxRx = 550;

        const minRy = 250;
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
                    <feGaussianBlur stdDeviation="5" />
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
                    className="arc-core2"
                /> 

                <path 
                    d={CORE_GLOW_PATH}
                    className="arc-core-underblur"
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

                {/* <rect
                className="noise"
                    x="0"
                    y="0"
                    width="2557"
                    height="1223"
                /> */}

        </svg>
    );
}