import "./Nebula.css";
import { useEffect, useMemo, useRef, useState } from "react";

type StarType = "distant" | "far" | "mid" | "close";

function createStars(count: number, type: StarType) {
    return Array.from({ length: count }, (_, i) => {
        const size =
            type === "distant" ? Math.random() * 0.4 + 0.2 :
            type === "far"      ? Math.random() * 0.5 + 0.5 :
            type === "mid"      ? Math.random() * 0.8 + 1.0 :
                                  Math.random() * 1.0 + 1.8;

        return {
            id: `${type}-${i}`,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size,
            opacity:
                type === "distant" ? Math.random() * 0.18 + 0.08 :
                type === "far"      ? Math.random() * 0.25 + 0.15 :
                type === "mid"      ? Math.random() * 0.35 + 0.25 :
                                      Math.random() * 0.45 + 0.35,
            blur: type === "close" ? Math.random() * 0.5 : 0,
        };
    });
}

type MouseTrack = {
    mouseX: number;
    mouseY: number;
};

export default function Nebula({ mouseX, mouseY }: MouseTrack) {
    const starDustSeed = useMemo(() => Math.floor(Math.random() * 100), []);    
    const [mousePos, setMousePos] = useState({ mouseX: 0, mouseY: 0 });
    
    const distantStars = useMemo(() => createStars(1920, "distant"), []);
    const farStars = useMemo(() => createStars(1080, "far"), []);
    const midStars = useMemo(() => createStars(720, "mid"), []);
    const closeStars = useMemo(() => createStars(360, "close"), []);

    const distantRef = useRef<HTMLDivElement>(null);
    const farRef = useRef<HTMLDivElement>(null);
    const midRef = useRef<HTMLDivElement>(null);
    const closeRef = useRef<HTMLDivElement>(null);
    
    useEffect(() => {
        const x = mouseX - 0.5;
        const y = mouseY - 0.5;

        distantRef.current?.style.setProperty(
            "transform",
            `translate3d(${x * -2}px, ${y * -2}px, 0)`
        );

        farRef.current?.style.setProperty(
            "transform",
            `translate3d(${x * 5}px, ${y * 5}px, 0)`
        );

        midRef.current?.style.setProperty(
            "transform",
            `translate3d(${x * 18}px, ${y * 18}px, 0)`
        );

        closeRef.current?.style.setProperty(
            "transform",
            `translate3d(${x * 45}px, ${y * 45}px, 0)`
        );
    },[mouseX, mouseY]);

    return (
        <div className="nebula">
            <div className="nebula-cloud cloud-1" />
            <div className="nebula-cloud cloud-2" />
            <div className="nebula-cloud cloud-3" />
            <div className="nebula-cloud cloud-4" />

            <div className="nebula-haze" />
                   
        
            <svg className="star-filter-svg" aria-hidden="true">
                <filter id="starDustFilter">
                    <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.9"
                        numOctaves="1"
                        seed={starDustSeed}
                    />
                    <feColorMatrix
                        type="matrix"
                        values="
                            0 0 0 0 1
                            0 0 0 0 1
                            0 0 0 0 1
                            0 0 0 7 -5
                        "
                    />
                </filter>
            </svg>

            <div className="star-dust" />

            <div className="stars">
                {/* <div className="nebula-cloud cloud-1" />
                <div className="nebula-cloud cloud-2" />
                <div className="nebula-cloud cloud-3" />
                <div className="nebula-cloud cloud-4" /> */}

                {/* <div className="nebula-haze" /> */}

                <div ref={distantRef} className="star-parallax">
                    <div className="star-layer star-layer-distant">
                        {distantStars.map(star => (
                            <span
                                key={star.id}
                                className="star star-distant"
                                style={{
                                    left: `${star.x}%`,
                                    top: `${star.y}%`,
                                    width: `${star.size}px`,
                                    height: `${star.size}px`,
                                    opacity: star.opacity,
                                    filter: `blur(${star.blur}px)`,
                                }}
                            />
                        ))}
                    </div>
                </div>

                <div ref={farRef} className="star-parallax">
                    <div className="star-layer star-layer-far">
                        {farStars.map(star => (
                            <span
                                key={star.id}
                                className="star star-far"
                                style={{
                                    left: `${star.x}%`,
                                    top: `${star.y}%`,
                                    width: `${star.size}px`,
                                    height: `${star.size}px`,
                                    opacity: star.opacity,
                                    filter: `blur(${star.blur}px)`,
                                }}
                            />
                        ))}
                    </div>
                </div>

                <div ref={midRef} className="star-parallax">
                    <div className="star-layer star-layer-mid">
                        {midStars.map(star => (
                            <span
                                key={star.id}
                                className="star star-mid"
                                style={{
                                    left: `${star.x}%`,
                                    top: `${star.y}%`,
                                    width: `${star.size}px`,
                                    height: `${star.size}px`,
                                    opacity: star.opacity,
                                    filter: `blur(${star.blur}px)`,
                                }}
                            />
                        ))}
                    </div>
                </div>

                <div ref={closeRef} className="star-parallax">
                    <div className="star-layer star-layer-close">
                        {closeStars.map(star => (
                            <span
                                key={star.id}
                                className="star star-close"
                                style={{
                                    left: `${star.x}%`,
                                    top: `${star.y}%`,
                                    width: `${star.size}px`,
                                    height: `${star.size}px`,
                                    opacity: star.opacity,
                                    filter: `blur(${star.blur}px)`,
                                }}
                            />
                        ))}
                    </div>
                </div>
            
            </div>

        </div>
    );
}