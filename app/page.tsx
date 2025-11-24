import LandingNavbar from '@/app/modules/Landing/LandingNavbar';
import LandingHero from '@/app/modules/Landing/LandingHero';
import LandingPricing from '@/app/modules/Landing/LandingPricing';
import LandingFooter from '@/app/modules/Landing/LandingFooter';
import { Box } from '@mui/material';

export default function Home() {
  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
      <LandingNavbar />
      <LandingHero />
      <LandingPricing />
      <LandingFooter />
    </Box>
  );
}
