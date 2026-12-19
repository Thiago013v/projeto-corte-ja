import { Suspense } from "react";
import { Spinner } from "@/components/ui/spinner";
import VerifyIsUserAutenticatedCadasterComponent from "./_components/verifyIsUserAutenticatedCadasterComponent";

export default function CadasterUserPage() {
  return (
    <Suspense
      fallback={<Spinner className="w-100 h-25 text-secondary"></Spinner>}
    >
      <VerifyIsUserAutenticatedCadasterComponent></VerifyIsUserAutenticatedCadasterComponent>
    </Suspense>
  );
}
