import Link from "next/link";

type LogoProps = {
  onClick?: () => void;
};

export function Logo({ onClick }: LogoProps) {
  return (
    <Link href="/" className="focus-ring flex flex-col leading-none" onClick={onClick}>
      <span className="font-display text-2xl text-ink">Optivize</span>
      <span className="text-xs font-semibold uppercase tracking-[0.24em] text-slate">
        Partners
      </span>
    </Link>
  );
}
