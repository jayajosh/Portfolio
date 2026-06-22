import "./ArcCore.css";
import { CORE_PATH } from "../CorePath";

export default function ArcCore() {
      return (
            <svg
                className="arc-core"
                viewBox="0 0 2557 1223"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
            >
                <defs>
                    <linearGradient id="coreGradientUnder" x1="100%" y1="0%" x2="0%" y2="100%" gradientTransform="rotate(90)">
                        <stop offset="0%" stopColor="#ffffff99" />
                        <stop offset="20%" stopColor="#ffffffaa" />
                        <stop offset="80%" stopColor="#ffffffaa" />
                        <stop offset="100%" stopColor="#ffffff99" />
                    </linearGradient>

                    <linearGradient id="coreGradient"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                    >
                        <stop offset="0%" stopColor="#ffffff00" />
                        <stop offset="20%" stopColor="#ffffff55" />
                        <stop offset="35%" stopColor="#ffffffff" />
                        <stop offset="60%" stopColor="#ffffff88" />
                        <stop offset="100%" stopColor="#ffffff00" />
                    </linearGradient>
                    
                    <linearGradient id="coreGradientGlow"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                    >
                        <stop offset="0%" stopColor="#ffffff00" />
                        <stop offset="15%" stopColor="#ffffff55" />
                        <stop offset="55%" stopColor="#ffffffff" />
                        <stop offset="85%" stopColor="#ffffff88" />
                        <stop offset="100%" stopColor="#ffffff00" />
                    </linearGradient>

                    <filter id="coreUnderBlur" x="-100%" y="-100%" width="400%" height="400%">
                        <feGaussianBlur stdDeviation="45" />
                    </filter>

                    <filter id="coreBlur" x="-100%" y="-100%" width="400%" height="400%">
                        <feGaussianBlur stdDeviation="5" />
                    </filter>

                    <filter id="coreSmallBlur" x="-100%" y="-100%" width="300%" height="300%">
                        <feGaussianBlur stdDeviation="6" />
                    </filter>

                    <filter id="coreMidBlur" x="-100%" y="-100%" width="300%" height="300%">
                        <feGaussianBlur stdDeviation="45" />
                    </filter>
                </defs>

                <path d={CORE_PATH} className="arc-core" />
                <path d={CORE_PATH} className="arc-core2" />
                <path d={CORE_PATH} className="arc-core3" />
                {/* <path d={CORE_PATH} className="arc-core-underblur" /> */}
            </svg>
        // </div>
    );
}