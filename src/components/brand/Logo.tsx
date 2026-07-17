import logoMark from "../../assets/logo-mark.png";

interface LogoProps {
  size?: number;
  className?: string;
  title?: string;
}

/**
 * Precision Chiropractic & Spine Clinic — official brand mark.
 * Rendered from the transparent PNG asset so it sits cleanly on any background.
 */
export default function Logo({
  size = 44,
  className = "",
  title = "Precision Chiropractic & Spine Clinic",
}: LogoProps) {
  return (
    <img
      src={logoMark}
      alt={title}
      width={size}
      height={size}
      loading="eager"
      decoding="async"
      className={`object-contain ${className}`}
    />
  );
}
