/** Shared SVG defs: the silver gradient and the MB diamond symbol, referenced by <Mark />. */
export function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <linearGradient id="silver" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4f4f4" />
          <stop offset=".35" stopColor="#9a9a9c" />
          <stop offset=".55" stopColor="#ededee" />
          <stop offset="1" stopColor="#88888b" />
        </linearGradient>
        <symbol id="mb" viewBox="20 24 588 464">
          <path
            fillRule="evenodd"
            d="M25 186 180 30H316V482L262 430V84H232V396L178 344V101L95 187 145 235 140 305ZM352 30H515L563 105 525 147 602 222 352 482ZM402 84V190L490 103 468 84ZM485 187 405 268V340L525 228Z"
          />
        </symbol>
      </defs>
    </svg>
  );
}

export function Mark() {
  return (
    <svg className="mark" viewBox="20 24 588 464" aria-hidden="true">
      <use href="#mb" />
    </svg>
  );
}

export function Arrow() {
  return (
    <svg className="arw" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}
