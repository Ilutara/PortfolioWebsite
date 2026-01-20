import React, {useEffect, useState} from "react";
import StarsOverlay from "./StarOverlay";

type BackgroundProps = {
    children: React.ReactNode; // anything you want to render on top
};

export default function Background({ children }: BackgroundProps) {
    const [angle, setAngle] = useState(0);

    // animate the swirling gradient
    useEffect(() => {
        let animationFrame: number;

        const animate = () => {
            setAngle((prev) => (prev + 0.5) % 360); // adjust speed here
            animationFrame = requestAnimationFrame(animate);
        };

        animationFrame = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(animationFrame);
    }, []);

    // calculate center position in %
    const centerX = 50 + 40 * Math.cos((angle * Math.PI) / 180);
    const centerY = 50 + 40 * Math.sin((angle * Math.PI) / 180);

    return (
        <div
            className="w-screen min-h-screen relative overflow-hidden"
            style={{
                background: `radial-gradient(circle at ${centerX}% ${centerY}%, #3e35e3, #908bef)`,
                transition: "background 0.05s linear",
            }}
        >
            <StarsOverlay />
            <div className="relative z-10">{children}</div>
        </div>
    );
}
