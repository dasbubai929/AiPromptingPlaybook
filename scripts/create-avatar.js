import sharp from 'sharp';

// High-definition 1200x1200 ultra-crisp vector portrait
const svg = `<svg width="1200" height="1200" viewBox="0 0 1200 1200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Crisp Background Gradient -->
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#8B929A" />
      <stop offset="50%" stop-color="#6F757D" />
      <stop offset="100%" stop-color="#51565D" />
    </linearGradient>

    <!-- Natural Skin Shades -->
    <linearGradient id="skinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#F3CBB1" />
      <stop offset="50%" stop-color="#E8B896" />
      <stop offset="100%" stop-color="#D19C79" />
    </linearGradient>
    
    <linearGradient id="skinShadow" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#BA8362" />
      <stop offset="100%" stop-color="#9C6B4B" />
    </linearGradient>

    <!-- Hair Color & Shading -->
    <linearGradient id="hairDark" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#231B19" />
      <stop offset="100%" stop-color="#0D0908" />
    </linearGradient>
    <linearGradient id="hairHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4E3D36" />
      <stop offset="50%" stop-color="#2E231F" />
      <stop offset="100%" stop-color="#140E0C" />
    </linearGradient>

    <!-- Suit & Tie -->
    <linearGradient id="suitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#50555E" />
      <stop offset="50%" stop-color="#3A3E46" />
      <stop offset="100%" stop-color="#25282E" />
    </linearGradient>

    <linearGradient id="tieGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#1D3557" />
      <stop offset="100%" stop-color="#0D1B2A" />
    </linearGradient>
  </defs>

  <!-- Background -->
  <rect width="1200" height="1200" fill="url(#bgGrad)" />

  <!-- Back Hair (shoulder length wavy volume) -->
  <g id="back-hair">
    <path d="M 280,480 Q 210,700 270,1000 Q 360,1050 420,920 Q 380,720 390,520 Z" fill="url(#hairDark)" />
    <path d="M 920,480 Q 990,700 930,1000 Q 840,1050 780,920 Q 820,720 810,520 Z" fill="url(#hairDark)" />
  </g>

  <!-- Shoulders & Tailored Suit -->
  <g id="body">
    <!-- Suit Body -->
    <path d="M 180,1200 L 330,840 Q 460,750 600,750 Q 740,750 870,840 L 1020,1200 Z" fill="url(#suitGrad)" />

    <!-- Vest -->
    <path d="M 450,780 L 600,930 L 750,780 L 720,1200 L 480,1200 Z" fill="#292C32" />

    <!-- White Shirt Collar -->
    <polygon points="495,690 600,795 705,690 660,645 540,645" fill="#FFFFFF" />
    <polygon points="435,675 540,772 495,690" fill="#E8E8E8" />
    <polygon points="765,675 660,772 705,690" fill="#E8E8E8" />

    <!-- Navy Blue Tie -->
    <polygon points="578,698 622,698 638,930 600,975 562,930" fill="url(#tieGrad)" />
    <polygon points="573,683 627,683 615,713 585,713" fill="#1D3557" />

    <!-- Lapels -->
    <path d="M 345,825 L 495,675 L 540,780 L 420,1080 Z" fill="#434850" />
    <path d="M 855,825 L 705,675 L 660,780 L 780,1080 Z" fill="#434850" />
  </g>

  <!-- Neck -->
  <rect x="525" y="570" width="150" height="135" rx="15" fill="url(#skinShadow)" />

  <!-- Face Contour -->
  <g id="head">
    <!-- Jawline & Face Oval -->
    <path d="M 405,390 C 405,180 480,150 600,150 C 720,150 795,180 795,390 C 795,555 720,645 600,645 C 480,645 405,555 405,390 Z" fill="url(#skinGrad)" />

    <!-- Ears -->
    <ellipse cx="398" cy="405" rx="24" ry="42" fill="#E8B896" />
    <ellipse cx="802" cy="405" rx="24" ry="42" fill="#E8B896" />
    <ellipse cx="398" cy="405" rx="12" ry="24" fill="#D19C79" />
    <ellipse cx="802" cy="405" rx="12" ry="24" fill="#D19C79" />

    <!-- Cheek & Jaw Shadows for Crisp Structure -->
    <path d="M 405,450 Q 480,580 600,615 Q 720,580 795,450 Q 735,630 600,645 Q 465,630 405,450 Z" fill="#C99370" />

    <!-- Sharp, Expressive Eyes -->
    <!-- Left Eye -->
    <g id="left-eye">
      <path d="M 488,375 Q 533,357 578,375 Q 533,396 488,375 Z" fill="#FFFFFF" stroke="#3D291F" stroke-width="3" />
      <circle cx="533" cy="375" r="18" fill="#412C1E" />
      <circle cx="533" cy="375" r="9" fill="#0F0A07" />
      <circle cx="539" cy="369" r="4.5" fill="#FFFFFF" />
      <!-- Upper Eyelid -->
      <path d="M 480,373.5 Q 533,352.5 585,373.5" stroke="#1F130E" stroke-width="6" fill="none" stroke-linecap="round" />
    </g>

    <!-- Right Eye -->
    <g id="right-eye">
      <path d="M 623,375 Q 668,357 713,375 Q 668,396 623,375 Z" fill="#FFFFFF" stroke="#3D291F" stroke-width="3" />
      <circle cx="668" cy="375" r="18" fill="#412C1E" />
      <circle cx="668" cy="375" r="9" fill="#0F0A07" />
      <circle cx="674" cy="369" r="4.5" fill="#FFFFFF" />
      <!-- Upper Eyelid -->
      <path d="M 615,373.5 Q 668,352.5 720,373.5" stroke="#1F130E" stroke-width="6" fill="none" stroke-linecap="round" />
    </g>

    <!-- Strong Crisp Eyebrows -->
    <path d="M 472,345 Q 533,327 585,342" stroke="#1A110D" stroke-width="10.5" fill="none" stroke-linecap="round" />
    <path d="M 728,345 Q 668,327 615,342" stroke="#1A110D" stroke-width="10.5" fill="none" stroke-linecap="round" />

    <!-- Nose -->
    <path d="M 591,360 L 588,458 Q 600,471 612,458 L 609,360" fill="none" />
    <path d="M 582,468 Q 600,480 618,468" stroke="#B07956" stroke-width="6" fill="none" stroke-linecap="round" />
    <path d="M 567,462 Q 582,471 591,462" stroke="#A26A48" stroke-width="4.5" fill="none" stroke-linecap="round" />
    <path d="M 633,462 Q 618,471 609,462" stroke="#A26A48" stroke-width="4.5" fill="none" stroke-linecap="round" />

    <!-- Lips & Warm Smile -->
    <path d="M 540,537 Q 600,567 660,537" stroke="#A95342" stroke-width="9" fill="none" stroke-linecap="round" />
    <path d="M 549,537 Q 600,555 651,537" fill="#883A2C" />
  </g>

  <!-- Wavy Dark Hair (Front Volume & Frame) -->
  <g id="front-hair">
    <!-- Top Hair Shell & Middle Parting -->
    <path d="M 405,330 C 375,195 450,105 600,105 C 750,105 825,195 795,330 C 765,225 705,165 600,165 C 495,165 435,225 405,330 Z" fill="url(#hairDark)" />

    <!-- Left Cascading Wavy Locks -->
    <path d="M 428,225 Q 345,315 375,450 Q 405,570 345,690 Q 300,780 360,870 Q 412,810 405,660 Q 450,540 420,420 Q 458,300 428,225 Z" fill="url(#hairDark)" />
    <path d="M 465,195 Q 390,300 420,420 Q 450,525 420,630 Q 375,750 420,825 Q 458,720 450,600 Q 480,465 450,315 Z" fill="url(#hairHighlight)" />

    <!-- Right Cascading Wavy Locks -->
    <path d="M 772,225 Q 855,315 825,450 Q 795,570 855,690 Q 900,780 840,870 Q 788,810 795,660 Q 750,540 780,420 Q 742,300 772,225 Z" fill="url(#hairDark)" />
    <path d="M 735,195 Q 810,300 780,420 Q 750,525 780,630 Q 825,750 780,825 Q 742,720 750,600 Q 720,465 750,315 Z" fill="url(#hairHighlight)" />

    <!-- Hair Texture Lines for High Detail -->
    <path d="M 495,172 Q 465,255 488,345" stroke="#4E3D36" stroke-width="7.5" fill="none" stroke-linecap="round" />
    <path d="M 705,172 Q 735,255 712,345" stroke="#4E3D36" stroke-width="7.5" fill="none" stroke-linecap="round" />
    <path d="M 390,420 Q 352,510 382,615" stroke="#382A24" stroke-width="9" fill="none" stroke-linecap="round" />
    <path d="M 810,420 Q 848,510 818,615" stroke="#382A24" stroke-width="9" fill="none" stroke-linecap="round" />
  </g>
</svg>`;

async function run() {
  // Render the vector portrait at a display-appropriate size. The avatar is shown
  // at ~128px, so 512x512 comfortably covers retina displays without shipping a
  // multi-megabyte image. WebP is the primary format; a PNG is written as a
  // fallback for <picture>.
  const base = sharp(Buffer.from(svg)).resize(512, 512);

  await base.clone().webp({ quality: 82 }).toFile('public/mrittunjoy-das.webp');
  await base.png({ compressionLevel: 9 }).toFile('public/mrittunjoy-das.png');

  console.log('Written optimized 512x512 headshot to public/mrittunjoy-das.webp and .png');
}

run();
