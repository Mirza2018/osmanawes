import { AuthShell } from "@/components/auth-shell";
import { PlanSelector } from "@/components/plan-selector";

export default function BusinessPlanPage() {
  return (
    <AuthShell
      bare
      subtitle="Your business account has been created successfully."
      title="Welcome to Q Skip!"
    >
      <PlanSelector />
    </AuthShell>
  );
}
