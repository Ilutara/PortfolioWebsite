import React, { useEffect, useState } from "react";

type Star = {
    top: number;
    left: number;
    size: number;
    delay: number;
    brightness: number;
    rotate?: number;
    rotateSpeed?: number;
};

const NUM_STARS = 50;

const stars: Star[] = Array.from({ length: NUM_STARS }).map(() => ({
    top: Math.random() * 100,
    left: Math.random() * 100,
    size: Math.random() * 2 + 1,
    delay: Math.random() * 5,
    brightness: Math.random() * 0.5 + 1,
    rotate: Math.random() * 360,
    rotateSpeed: Math.random() < 0.5 ? Math.random() * 30 + 10 : 0,
}));

export default function StarsOverlay() {
    const [time, setTime] = useState(0);

    useEffect(() => {
        let animationFrame: number;
        const animate = () => {
            setTime((prev) => prev + 0.016); // approx 60fps
            animationFrame = requestAnimationFrame(animate);
        };
        animationFrame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationFrame);
    }, []);

    return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {stars.map((star, i) => {
                const rotation = star.rotateSpeed ? star.rotate! + star.rotateSpeed! * time : star.rotate;
                return (
                    <img
                        key={i}
                        src="/star.png" // your star image
                        alt="star"
                        className="absolute animate-twinkle"
                        style={{
                            top: `${star.top}%`,
                            left: `${star.left}%`,
                            width: `${star.size * 4}px`,
                            height: `${star.size * 4}px`,
                            animationDelay: `${star.delay}s`,
                            filter: `brightness(${star.brightness})`,
                            transform: `rotate(${rotation}deg)`,
                            transformOrigin: "center center",
                        }}
                    />
                );
            })}
        </div>
    );
}
