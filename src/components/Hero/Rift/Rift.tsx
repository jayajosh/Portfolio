import "./Rift.css";
import RiftMask from "../../../assets/RiftMask.png";


export default function Rift() {
    return (
        <div className="rift-layer">
            <div
                className="Rift"
                style={{
                    backgroundImage:`url(${RiftMask})`
                }}
            />
            <div
                className="RiftShadow"
                style={{
                    WebkitMaskImage: `url(${RiftMask})`,
                    maskImage: `url(${RiftMask})`,
                }}
            />
        </div>
    );
}