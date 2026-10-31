import SharkAnimation from "../components/animations/SharkAnimation";

function Animation() {
    return (
        <div className="animation-wrapper fullscreen-scene">
            <div style={{ width: "100%", height: "100%", background: "#1a1a1a" }}>
                {/* SharkAnimation component */}
                <SharkAnimation />
            </div>
        </div>
    );
}

export default Animation;
