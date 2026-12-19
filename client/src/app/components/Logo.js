// A peacock feather's eye: "vision", with an Indian accent

export const FeatherEye = (props) => (
  <svg viewBox="0 0 64 64" aria-hidden="true" {...props}>
    <path
      d="M32 2C49 17 58 29 58 40a26 22 0 0 1-52 0C6 29 15 17 32 2Z"
      fill="#2a9486"
    />
    <ellipse cx="32" cy="40" rx="18" ry="15" fill="#ffb52e" />
    <circle cx="32" cy="40" r="10" fill="#07332f" />
    <circle cx="36" cy="36" r="3.2" fill="white" />
  </svg>
);

export const Logo = () => (
  <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
    <FeatherEye width="38" height="38" />
    <span
      style={{
        fontFamily: "var(--heading)",
        fontWeight: 700,
        fontSize: 21,
        lineHeight: 0.95,
        letterSpacing: "-0.02em",
      }}
    >
      Vision Hire
      <span
        style={{
          display: "block",
          fontSize: 14.5,
          fontWeight: 500,
          letterSpacing: 0,
        }}
      >
        Solutions
      </span>
    </span>
  </span>
);
