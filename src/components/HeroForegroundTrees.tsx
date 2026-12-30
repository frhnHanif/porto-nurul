export function ForegroundTreesOverlay({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className={`h-full w-full fill-current ${className}`}
    >
      {/* Left side organic tree silhouette */}
      <g opacity="0.42" className="text-[#0f3d3e] dark:text-[#0d2224]">
        <ellipse cx="95" cy="95" rx="185" ry="120" />
        <ellipse cx="265" cy="52" rx="145" ry="88" />
        <ellipse cx="145" cy="245" rx="150" ry="96" />
        <ellipse cx="45" cy="405" rx="125" ry="110" />
        <ellipse cx="70" cy="610" rx="115" ry="120" />
        <ellipse cx="38" cy="790" rx="135" ry="140" />
        <circle cx="290" cy="175" r="52" />
        <circle cx="220" cy="340" r="46" />
      </g>
      <g className="text-[#111c1e] dark:text-[#06090b]">
        <path d="M-20 900 L-20 0 L155 0 C130 95 108 175 112 248 C158 212 224 192 315 162 C258 206 184 242 114 294 C118 378 104 468 92 558 C128 534 176 518 228 504 C180 542 132 574 88 612 C76 708 92 812 136 900 Z" />
        <path d="M-25 0 L410 0 C395 58 345 96 286 98 C258 148 196 172 136 164 C94 218 26 238 -25 220 Z" />
        <ellipse cx="195" cy="118" rx="92" ry="62" transform="rotate(-10 195 118)" />
        <ellipse cx="332" cy="46" rx="88" ry="48" transform="rotate(8 332 46)" />
        <ellipse cx="255" cy="182" rx="68" ry="44" transform="rotate(-14 255 182)" />
        <ellipse cx="145" cy="272" rx="86" ry="58" transform="rotate(-8 145 272)" />
        <ellipse cx="82" cy="378" rx="84" ry="64" transform="rotate(6 82 378)" />
        <ellipse cx="165" cy="422" rx="54" ry="38" transform="rotate(-12 165 422)" />
        <ellipse cx="52" cy="522" rx="92" ry="70" transform="rotate(-6 52 522)" />
        <ellipse cx="152" cy="542" rx="48" ry="30" transform="rotate(14 152 542)" />
        <ellipse cx="78" cy="692" rx="108" ry="82" />
        <ellipse cx="162" cy="762" rx="74" ry="54" />
        <ellipse cx="56" cy="842" rx="135" ry="96" />
        <path d="M292 152 C328 134 368 142 384 166 C350 184 314 182 292 152 Z" />
        <path d="M214 278 C248 264 282 276 296 298 C264 312 232 304 214 278 Z" />
        <path d="M188 492 C218 476 250 484 264 504 C236 520 206 514 188 492 Z" />
        <path d="M210 710 C246 690 282 698 298 720 C268 742 232 736 210 710 Z" />
      </g>

      {/* Right side organic tree silhouette (positioned at x=920..1440) */}
      <g transform="translate(920 0)">
        <g opacity="0.42" className="text-[#0f3d3e] dark:text-[#0d2224]">
          <ellipse cx="425" cy="108" rx="180" ry="118" />
          <ellipse cx="255" cy="56" rx="142" ry="86" />
          <ellipse cx="380" cy="260" rx="148" ry="98" />
          <ellipse cx="472" cy="422" rx="122" ry="112" />
          <ellipse cx="452" cy="618" rx="116" ry="120" />
          <ellipse cx="484" cy="796" rx="135" ry="142" />
          <circle cx="228" cy="184" r="50" />
          <circle cx="304" cy="358" r="46" />
        </g>
        <g className="text-[#111c1e] dark:text-[#06090b]">
          <path d="M540 900 L540 0 L368 0 C392 98 416 184 410 258 C362 222 296 202 206 174 C264 218 338 254 408 308 C402 392 418 478 430 568 C392 544 344 526 292 514 C342 552 388 584 434 624 C446 716 430 816 382 900 Z" />
          <path d="M545 0 L118 0 C134 58 182 96 242 98 C272 150 332 174 392 164 C432 220 498 240 545 224 Z" />
          <ellipse cx="328" cy="122" rx="90" ry="60" transform="rotate(10 328 122)" />
          <ellipse cx="192" cy="50" rx="86" ry="48" transform="rotate(-8 192 50)" />
          <ellipse cx="268" cy="188" rx="68" ry="44" transform="rotate(14 268 188)" />
          <ellipse cx="378" cy="284" rx="86" ry="56" transform="rotate(8 378 284)" />
          <ellipse cx="442" cy="390" rx="86" ry="64" transform="rotate(-6 442 390)" />
          <ellipse cx="358" cy="434" rx="54" ry="36" transform="rotate(12 358 434)" />
          <ellipse cx="468" cy="530" rx="94" ry="70" transform="rotate(6 468 530)" />
          <ellipse cx="368" cy="552" rx="48" ry="30" transform="rotate(-14 368 552)" />
          <ellipse cx="444" cy="702" rx="108" ry="82" />
          <ellipse cx="358" cy="770" rx="74" ry="54" />
          <ellipse cx="466" cy="848" rx="135" ry="96" />
          <path d="M226 164 C190 144 152 152 136 176 C170 196 206 192 226 164 Z" />
          <path d="M308 292 C272 276 238 288 224 310 C256 326 288 318 308 292 Z" />
          <path d="M332 502 C302 486 270 494 256 514 C284 530 314 524 332 502 Z" />
          <path d="M312 720 C276 700 240 708 224 730 C254 752 290 746 312 720 Z" />
        </g>
      </g>
    </svg>
  );
}
