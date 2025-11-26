import MarketingTheme from '@/app/(marketing)/theme/MarketingTheme';

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MarketingTheme>
      {children}
    </MarketingTheme>
  );
}
