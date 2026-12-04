import { WorkspaceSetup } from "@/components/Admin/Setup/WorkspaceSetup";
import { PermissionsProvider } from "@/context/PermissionsContext";

/** Right after signup: what will this workspace run on Rhinon? Full screen, no sidebar — so it brings its own PermissionsProvider (the shell normally does). */
export default function SetupPage() {
  return (
    <PermissionsProvider>
      <WorkspaceSetup />
    </PermissionsProvider>
  );
}
