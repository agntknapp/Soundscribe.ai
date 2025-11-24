import { WorkspaceShell } from '@/modules/Workspace/layout';
import OverviewModule from '@/modules/Overview';

export default function DashboardPage() {
  return (
    <WorkspaceShell>
      <OverviewModule />
    </WorkspaceShell>
  );
}
