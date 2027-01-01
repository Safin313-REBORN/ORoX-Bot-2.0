import Link from "next/link";
import { Robot3D } from "@/components/robot/Robot3DClient";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-[600px] flex-col items-center px-5 pt-28 pb-20 text-center">
      <Robot3D mood="sleepy" interactive={false} className="w-[180px]" />
      <p className="mono mt-4">Error 404</p>
      <h1 className="mt-3 text-4xl font-medium tracking-[-0.04em] text-orox-text">
        ORoX couldn&apos;t find this page.
      </h1>
      <p className="mt-3 text-base text-orox-muted">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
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
