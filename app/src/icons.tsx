import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

// Drawn in one 24-unit grid with a 2-unit round stroke.
const PATHS = {
  plus: 'M12 5v14M5 12h14',
  left: 'M15 5l-7 7 7 7',
  right: 'M9 5l7 7-7 7',
  up: 'M12 19V5M6 11l6-6 6 6',
  down: 'M12 5v14M6 13l6 6 6-6',
  images: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4',
  scan: 'M4 8V5h3M17 5h3v3M20 16v3h-3M7 19H4v-3M4 12h16',
  replace: 'M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5',
  trash: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13',
  check: 'M5 12l5 5 9-10',
  torch: 'M13 3L5 14h6l-1 7 8-11h-6z',
  copy: 'M9 9h11v11H9zM5 15V4h10',
  open: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',
} as const;

export type IconName = keyof typeof PATHS | 'more';

export function Icon({ name, color, size = 24 }: { name: IconName; color: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {name === 'more' ? (
        <>
          <Circle cx={12} cy={5} r={2} fill={color} />
          <Circle cx={12} cy={12} r={2} fill={color} />
          <Circle cx={12} cy={19} r={2} fill={color} />
        </>
      ) : (
        <Path d={PATHS[name]} stroke={color} strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </Svg>
  );
}
