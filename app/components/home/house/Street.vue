<template>
  <div aria-hidden="true" class="house-ground relative flex justify-center">
    <svg viewBox="0 0 320 170" class="h-32 md:h-44">
      <rect x="20" width="280" height="170" class="fill-concrete-shade" />
      <rect x="70" y="40" width="180" height="120" class="fill-lamp" />
      <path d="M70 72h180M115 40v120M160 72v88M205 40v120" class="stroke-ink" stroke-width="5" />
      <rect x="70" y="40" width="180" height="120" fill="none" class="stroke-ink" stroke-width="7" />
      <path d="M151 108v20M169 108v20" class="stroke-ink" stroke-width="4" />
      <rect y="18" width="320" height="14" class="fill-concrete-light" />
      <rect y="32" width="320" height="8" class="fill-concrete-dark" />
      <rect x="50" y="160" width="220" height="10" class="fill-concrete-light" />
    </svg>

    <svg viewBox="0 0 200 320" class="absolute -bottom-2 left-[3%] hidden h-52 md:block">
      <path
        d="M100 320V120M100 230 48 150M100 210l56-82M100 170 70 84M100 150l28-82M62 172 22 140M142 148l38-18M78 108 50 70M122 84l26-38M100 124V40"
        fill="none"
        class="stroke-ink"
        stroke-width="7"
      />
    </svg>

    <svg viewBox="0 0 240 100" class="absolute -bottom-9 left-[4%] h-14 md:left-[16%] md:h-24">
      <path d="M8 78V50l10-8 40-4 26-30h84l30 32 30 6 6 10v22z" class="fill-signal" />
      <path d="M72 38 92 16h30v22zM130 16h34l20 22h-54z" class="fill-glass-dark" />
      <path d="M8 62h226" class="stroke-ink" stroke-width="4" />
      <rect x="4" y="68" width="234" height="10" class="fill-concrete-dark" />
      <rect x="8" y="48" width="10" height="10" class="fill-lamp" />
      <circle cx="56" cy="80" r="18" class="fill-ink" />
      <circle cx="56" cy="80" r="8" class="fill-concrete-mid" />
      <circle cx="188" cy="80" r="18" class="fill-ink" />
      <circle cx="188" cy="80" r="8" class="fill-concrete-mid" />
    </svg>

    <svg viewBox="0 0 120 320" class="absolute right-[8%] -bottom-2 hidden h-52 md:block">
      <path d="M90 320V20H30" fill="none" class="stroke-concrete-light" stroke-width="7" />
      <path d="M8 16h44v12H8z" class="fill-lamp" />
    </svg>
  </div>
</template>
