import { DrinkIllustrationType } from '../types';

interface DrinkArtworkProps {
  type: DrinkIllustrationType;
  alt: string;
}

export function DrinkArtwork({ type, alt }: DrinkArtworkProps) {
  switch (type) {
    case 'lavender-raf':
      return (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full bg-gradient-to-br from-[#F4ECE1] via-[#EDE2D4] to-[#E3D3C1] flex items-center justify-center p-6"
        >
          <svg viewBox="0 0 240 180" className="w-full h-full max-w-[220px]" aria-hidden="true">
            <ellipse cx="120" cy="146" rx="68" ry="12" fill="#D5C4B0" />
            <ellipse cx="120" cy="143" rx="60" ry="9" fill="#FAF6F0" stroke="#C5B39E" strokeWidth="1.5" />
            <path
              d="M78 72 H162 L152 132 C150 139 140 143 120 143 C100 143 90 139 88 132 Z"
              fill="#FAF6F0"
              stroke="#B8A28B"
              strokeWidth="1.75"
            />
            <path
              d="M160 82 C176 82 180 96 174 108 C170 116 161 118 154 116"
              fill="none"
              stroke="#B8A28B"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <ellipse cx="120" cy="72" rx="42" ry="11" fill="#E6D5C0" stroke="#B8A28B" strokeWidth="1.5" />
            <ellipse cx="120" cy="72" rx="34" ry="7.5" fill="#D9B68C" />
            <path
              d="M105 70 Q120 64 135 70"
              fill="none"
              stroke="#FAF6F0"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Lavender sprig */}
            <path d="M98 68 C108 55 124 44 140 34" stroke="#6E7862" strokeWidth="1.5" fill="none" />
            <circle cx="124" cy="46" r="3" fill="#8C7396" />
            <circle cx="131" cy="41" r="3" fill="#9D85A8" />
            <circle cx="138" cy="36" r="2.75" fill="#8C7396" />
            <circle cx="117" cy="51" r="2.75" fill="#9D85A8" />
          </svg>
        </div>
      );

    case 'matcha-latte':
      return (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full bg-gradient-to-br from-[#F2EEE4] via-[#E8E6D8] to-[#DCE0CD] flex items-center justify-center p-6"
        >
          <svg viewBox="0 0 240 180" className="w-full h-full max-w-[220px]" aria-hidden="true">
            <ellipse cx="120" cy="144" rx="64" ry="11" fill="#C9CEBA" />
            <path
              d="M72 74 C72 118 88 140 120 140 C152 140 168 118 168 74 Z"
              fill="#FAF7F0"
              stroke="#A39B8B"
              strokeWidth="1.75"
            />
            <ellipse cx="120" cy="74" rx="48" ry="13" fill="#ECE6D9" stroke="#A39B8B" strokeWidth="1.5" />
            <ellipse cx="120" cy="74" rx="40" ry="9.5" fill="#78965E" />
            <path
              d="M108 74 C114 68 126 68 132 74 C126 78 114 78 108 74 Z"
              fill="#F6F4EC"
              opacity="0.9"
            />
            {/* Bamboo whisk silhouette */}
            <path d="M168 42 L182 26" stroke="#A9865B" strokeWidth="4" strokeLinecap="round" />
            <path
              d="M164 46 C158 52 162 58 168 54 C174 50 172 44 164 46 Z"
              fill="none"
              stroke="#A9865B"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      );

    case 'buckwheat-tea':
      return (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full bg-gradient-to-br from-[#F6EFE2] via-[#EFE3CF] to-[#E4D3B6] flex items-center justify-center p-6"
        >
          <svg viewBox="0 0 240 180" className="w-full h-full max-w-[220px]" aria-hidden="true">
            <ellipse cx="120" cy="147" rx="74" ry="11" fill="#D4C0A1" />
            {/* Glass pot */}
            <path
              d="M66 94 C66 64 84 48 110 48 C136 48 154 64 154 94 C154 122 140 140 110 140 C80 140 66 122 66 94 Z"
              fill="#FCF8EF"
              fillOpacity="0.65"
              stroke="#A68B6B"
              strokeWidth="1.75"
            />
            <path
              d="M72 98 C72 118 84 134 110 134 C136 134 148 118 148 98 Z"
              fill="#D9A84E"
              fillOpacity="0.82"
            />
            <path
              d="M153 72 C172 72 174 102 153 108"
              fill="none"
              stroke="#A68B6B"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path d="M67 84 L48 72 L52 94" fill="none" stroke="#A68B6B" strokeWidth="2" strokeLinejoin="round" />
            <ellipse cx="110" cy="48" rx="22" ry="6" fill="#C79F65" stroke="#8C6B43" strokeWidth="1.25" />
            {/* Small ceramic cup */}
            <path
              d="M166 112 H200 L195 138 C194 142 172 142 171 138 Z"
              fill="#FAF6EE"
              stroke="#A68B6B"
              strokeWidth="1.5"
            />
            <ellipse cx="183" cy="112" rx="17" ry="4.5" fill="#DEB25C" stroke="#A68B6B" strokeWidth="1.2" />
          </svg>
        </div>
      );

    case 'buckthorn-lemonade':
      return (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full bg-gradient-to-br from-[#F7EFE2] via-[#F2E2CC] to-[#EAD0AE] flex items-center justify-center p-6"
        >
          <svg viewBox="0 0 240 180" className="w-full h-full max-w-[220px]" aria-hidden="true">
            <ellipse cx="120" cy="150" rx="54" ry="9" fill="#D7BD9D" />
            {/* Tall glass */}
            <path
              d="M90 42 H150 L143 145 H97 Z"
              fill="#FFFDF8"
              fillOpacity="0.55"
              stroke="#A78A6C"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            {/* Amber citrus liquid */}
            <path d="M93 74 H147 L142 143 H98 Z" fill="#E3903B" fillOpacity="0.85" />
            {/* Ice cubes */}
            <rect
              x="102"
              y="62"
              width="16"
              height="16"
              rx="3"
              transform="rotate(-12 110 70)"
              fill="#FFFDF9"
              fillOpacity="0.72"
              stroke="#F3D6B3"
            />
            <rect
              x="120"
              y="72"
              width="16"
              height="16"
              rx="3"
              transform="rotate(10 128 80)"
              fill="#FFFDF9"
              fillOpacity="0.68"
              stroke="#F3D6B3"
            />
            {/* Citrus wheel */}
            <circle cx="148" cy="48" r="16" fill="#E87A3D" stroke="#F6D5A9" strokeWidth="2.5" />
            <circle cx="148" cy="48" r="10" fill="#F2B863" />
            {/* Straw */}
            <line x1="112" y1="22" x2="124" y2="128" stroke="#6E4E3B" strokeWidth="2.5" strokeLinecap="round" />
            {/* Sea buckthorn berries */}
            <circle cx="107" cy="126" r="3.5" fill="#D95E26" />
            <circle cx="116" cy="131" r="3" fill="#E07232" />
            <circle cx="131" cy="128" r="3.5" fill="#D95E26" />
          </svg>
        </div>
      );
  }
}
