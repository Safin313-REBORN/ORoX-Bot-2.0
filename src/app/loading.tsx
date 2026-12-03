import { NewtonsCradleLoader } from "@/components/ui/NewtonsCradleLoader";

export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <NewtonsCradleLoader color="#F6EFD9" />
    </div>
  );
}
