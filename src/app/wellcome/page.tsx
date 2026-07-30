import { AuthShell } from "@/components/auth-shell";
import { WellcomeMessage } from "@/components/wellcome-message";

export default function BusinessPlanPage() {
  return (
    <AuthShell
      bare
      subtitle="Your business account has been created successfully."
      title="Welcome to Q Skip!"
    >
      <WellcomeMessage />
    </AuthShell>
  );
}
