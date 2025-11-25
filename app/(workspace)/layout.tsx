import WorkspaceTheme from '@/modules/Workspace/theme/WorkspaceTheme';

export default function WorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <WorkspaceTheme>
      {children}
    </WorkspaceTheme>
  );
}
