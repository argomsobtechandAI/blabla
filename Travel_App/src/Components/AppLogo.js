import React from 'react';
import Svg, { Path, Circle, G, Rect } from 'react-native-svg';

const AppLogo = ({ size = 150, color = "#248907", bg = "transparent" }) => {
    return (
        <Svg width={size} height={size} viewBox="0 0 200 200">
            {bg !== "transparent" && <Circle cx="100" cy="100" r="95" fill={bg} />}

            <G transform="translate(100, 100)">
                {/* Thin Circular Swoosh */}
                <Path
                    d="M -80 0 A 80 80 0 1 1 80 0 A 80 80 0 0 1 -40 70"
                    fill="none"
                    stroke={color}
                    strokeWidth="4"
                    strokeLinecap="round"
                />

                {/* Secondary swoosh for depth */}
                <Path
                    d="M -70 80 A 100 100 0 0 0 70 80"
                    fill="none"
                    stroke={color}
                    strokeWidth="2"
                    opacity="0.4"
                />

                {/* Leaves at the top left break the circle */}
                <G transform="translate(-75, -60) rotate(-40)">
                    <Path
                        d="M 0 0 C 20 -20 40 -20 50 0 C 40 20 20 20 0 0"
                        fill={color}
                    />
                    <Path
                        d="M -10 -15 C 5 -35 25 -35 35 -15 C 25 5 5 5 -10 -15"
                        fill={color}
                        transform="rotate(-30)"
                    />
                </G>

                {/* Detailed Bus Illustration */}
                <G transform="translate(-50, -25)">
                    {/* Bus Body */}
                    <Path
                        d="M 5 8 Q 5 0 15 0 L 85 0 Q 95 0 95 8 L 95 40 Q 95 45 90 45 L 10 45 Q 5 45 5 40 Z"
                        fill={color}
                    />
                    {/* Front Large Window */}
                    <Path
                        d="M 8 5 L 35 5 L 35 32 L 12 32 Q 8 30 8 20 Z"
                        fill="#FFFFFF"
                    />
                    {/* Three Window Panes */}
                    <Rect x="40" y="5" width="14" height="18" rx="2" fill="#FFFFFF" />
                    <Rect x="58" y="5" width="14" height="18" rx="2" fill="#FFFFFF" />
                    <Rect x="76" y="5" width="14" height="18" rx="2" fill="#FFFFFF" />

                    {/* Wheels */}
                    <Circle cx="25" cy="45" r="7" fill={color} stroke="#FFFFFF" strokeWidth="2" />
                    <Circle cx="75" cy="45" r="7" fill={color} stroke="#FFFFFF" strokeWidth="2" />
                    <Circle cx="25" cy="45" r="2" fill="#FFFFFF" />
                    <Circle cx="75" cy="45" r="2" fill="#FFFFFF" />
                </G>
            </G>
        </Svg>
    );
};

export default AppLogo;
