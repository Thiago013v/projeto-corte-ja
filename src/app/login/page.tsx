import { Suspense } from "react";
import { Spinner } from "@/components/ui/spinner";
import VerifyIsUserAutenticatedLoginComponent from "./_components/VerifyIsUserAutenticatedLogin";

export default function CadasterUserPage() {
  return (
    <Suspense
      fallback={<Spinner className="w-100 h-25 text-secondary"></Spinner>}
    >
      <VerifyIsUserAutenticatedLoginComponent></VerifyIsUserAutenticatedLoginComponent>
    </Suspense>
  );
}
