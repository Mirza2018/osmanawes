import { AuthShell } from "@/components/auth-shell";
import { PlanSelector } from "@/components/plan-selector";

export default function BusinessPlanPage() {
  return (
    <AuthShell
      bare
      subtitle="You can upgrade or downgrade anytime."
      title="Choose your subscription plan"
    >
      <PlanSelector />
    </AuthShell>
  );
}
