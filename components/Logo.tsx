export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="/" aria-label="TYGA home" className="inline-flex items-center">
      <img
        src={light ? "/brand/tyga-logo-white.png" : "/brand/tyga-logo-black.png"}
        alt="TYGA — Thank You God Always"
        className="h-auto w-[112px] md:w-[132px] object-contain"
      />
    </a>
  );
}
