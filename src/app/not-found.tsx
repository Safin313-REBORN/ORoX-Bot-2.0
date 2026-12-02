import Link from "next/link";
import { RobotFace } from "@/components/robot/RobotFace";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-[600px] flex-col items-center px-5 py-20 text-center">
      <RobotFace mood="dizzy" size="md" interactive={false} />
      <h1 className="mt-8 font-heading text-4xl font-bold text-orox-text">
        404 — ORoX got a little dizzy
      </h1>
      <p className="mt-3 text-base text-orox-muted">
        We couldn&apos;t find the page you were looking for. Let&apos;s head
        back to your desk.
      </p>
      <Link href="/" className="mt-6">
        <Button size="lg">Back to Home</Button>
      </Link>
    </div>
  );
}
