import "./ArcHotspot.css";
import { useEffect, useRef, useState } from "react";

const CORE_PATH =
    "M2226.9,309.03C2097.6,429.4,1974.38,509.56,1882.01,561.47C1753.15,633.89,1645.38,673.22,1578.01,697.47C1513.45,720.71,1404.8,759.28,1256.23,785.91C1163.71,802.49,1084.34,809.32,1025.12,812.24";

type MouseTrack = {
    mouseX: number;
};

export default function ArcHotspot({ mouseX }: MouseTrack) {
    const pathRef = useRef<SVGPathElement | null>(null);
    const hotspotLengthRef = useRef(0);
    const animationRef = useRef<number | null>(null);

    const [hotspot, setHotspot] = useState({
        x: 1280,
        y: 680,
        angle: -18,
        rx: 350,
        ry: 220,
        opacity: 0.65,
    });

    useEffect(() => {
        const path = pathRef.current;
        if (!path) return;
        hotspotLengthRef.current = path.getTotalLength() * 0.5;
    }, []);

    useEffect(() => {
        const path = pathRef.current;
        if (!path) return;

        const length = path.getTotalLength();
        const startLength = length * (1 / 8);
        const endLength = length * (7 / 8);
        const clampedX = Math.max(0, Math.min(1, mouseX));

        const targetLength =
            startLength + (endLength - startLength) * (1 - clampedX);

        function animate() {
            const path = pathRef.current;
            if (!path) return;

            const current = hotspotLengthRef.current;
            const distance = targetLength - current;
            const nextLength = current + distance * 0.08;

            hotspotLengthRef.current = nextLength;

            const point = path.getPointAtLength(nextLength);
            const prevPoint = path.getPointAtLength(Math.max(0, nextLength - 8));
            const nextPoint = path.getPointAtLength(Math.min(length, nextLength + 8));

            const angle =
                Math.atan2(nextPoint.y - prevPoint.y, nextPoint.x - prevPoint.x) *
                (180 / Math.PI);

            const t = nextLength / length;
            const centreStrength = Math.sin(t * Math.PI);

            setHotspot({
                x: point.x,
                y: point.y,
                angle,
                rx: 180 + 220 * centreStrength,
                ry: 100 + 180 * centreStrength,
                opacity: 0.25 + centreStrength * 0.55,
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
            className="arc-hotspot"
            viewBox="0 0 2557 1223"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
        >
            <defs>
                <radialGradient id="hotspotGradient">
                    <stop offset="0%" stopColor="white" stopOpacity="0.9" />
                    <stop offset="35%" stopColor="#D6D3C8" stopOpacity="0.35" />
                    <stop offset="70%" stopColor="#F24BE7" stopOpacity="0.12" />
                    <stop offset="100%" stopColor="white" stopOpacity="0" />
                </radialGradient>

                <filter id="hotspotBlur" x="-200%" y="-200%" width="900%" height="300%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="5" />
                </filter>
            </defs>

            <g className="hotspot-align">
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
                    cy={hotspot.y + 25}
                    rx={hotspot.rx}
                    ry={hotspot.ry + 25}
                    opacity={hotspot.opacity}
                    transform={`rotate(${hotspot.angle} ${hotspot.x} ${hotspot.y})`}
                />
            </g>
        </svg>
    );
}