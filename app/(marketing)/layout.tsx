import AppTheme from '@/modules/LandingPage/shared-theme/AppTheme';

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppTheme>
      {children}
    </AppTheme>
  );
}
