import { DottedRadar } from "@/components/DottedRadar";

export default function Loading() {
  return (
    <div className="flex min-h-screen items-end justify-center bg-black px-2 sm:px-6">
      <div className="w-full max-w-[1360px]">
        <DottedRadar animated label="Loading Radar" />
      </div>
    </div>
  );
}
