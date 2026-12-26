import Link from "next/link";
import { AlchiMascot } from "@/components/AlchiMascot";

export default function NotFound() {
  return (
    <div className="dot-pattern flex min-h-[72vh] flex-col items-center justify-center px-6 py-20 text-center">
      <div className="comic-surface max-w-md rounded-[32px] bg-[#FFF5F8] p-10">
        <AlchiMascot mood="upside-down" size={140} className="mx-auto" />
        <h1 className="mt-4 font-display text-4xl font-bold text-[#26232B]">
          Oops! We took a wrong turn.
        </h1>
        <p className="mt-2 text-sm font-medium text-[#26232B]/75">
          Alchi spilled a little stardust and lost this page. Let&apos;s head back home!
        </p>
        <Link
          href="/"
          className="comic-btn mt-6 inline-block rounded-full bg-[#FFE58A] px-7 py-3 text-sm font-bold text-[#26232B]"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
