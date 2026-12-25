/** biome-ignore-all lint/a11y/noSvgWithoutTitle: <explanation> */
import Link from "next/link";


export const Logo = () => {
  return (
    <Link
      href="/"
      className="flex items-center gap-1 group-data-[collapsible=icon]:justify-center"
    >
      <img
        src={"/logo_icon.png"}
        alt="logo"
        className="w-30 h-9 sm:w-36 sm:h-10 object-fill"
      />
    </Link>
  );
};



