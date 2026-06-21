import { useState } from "react";
import ArcGlow from "./ArcGlow/ArcGlow";
import Nebula from "./Nebula/Nebula";
import "./Hero.css";

export default function Hero() {
    const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 });

    function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
        const rect = e.currentTarget.getBoundingClientRect();
        setMouse({
            x: (e.clientX - rect.left) / rect.width,
            y: (e.clientY - rect.top) / rect.height,
        });
    }

    return (
        <section className="hero" onMouseMove={handleMouseMove}>
            <Nebula mouseX={mouse.x} mouseY={mouse.y} />
            <ArcGlow mouseX={mouse.x}/>

            {/* <div className="hero-content">
                <h1>
                    Building digital experiences with precision and purpose.
                </h1>

                <p>
                    Software developer creating applications,
                    embedded systems and digital experiences.
                </p>

                <div className="hero-buttons">
                    <button>View Work</button>
                    <button>About Me</button>
                </div>
            </div> */}
        </section>
    );
}