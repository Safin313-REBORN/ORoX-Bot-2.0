import Link from "next/link";
import { Robot } from "@/components/robot/Robot";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-[600px] flex-col items-center px-5 pt-36 pb-20 text-center">
      <Robot mood="sleepy" size="md" />
      <p className="mono mt-10">Error 404</p>
      <h1 className="mt-3 text-4xl font-medium tracking-[-0.04em] text-[#F3F3F0]">
        ORoX dozed off here.
      </h1>
      <p className="mt-3 text-base text-[#8B8B92]">
        We couldn&apos;t find the page you were looking for.
      </p>
      <Link
        href="/"
        className="v4-btn mt-7 inline-flex items-center px-6 py-3 rounded-full bg-[#F3F3F0] text-[#0A0A0B] text-sm font-medium transition-colors hover:bg-[#FF5B2E] hover:text-white"
      >
        Back to Home
      </Link>
    </div>
  );
}
