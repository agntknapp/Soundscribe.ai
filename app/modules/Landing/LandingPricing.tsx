'use client';
import * as React from 'react';
import { Box, Button, Card, CardActions, CardContent, CardHeader, Container, Grid, Typography } from '@mui/material';
import StarIcon from '@mui/icons-material/StarBorder';

const tiers = [
  { title: 'Free', price: '0', description: ['45 min / month', 'Standard Speed', 'TXT Export'], buttonText: 'Sign up free', buttonVariant: 'outlined' },
  { title: 'Pro', subheader: 'Most popular', price: '9', description: ['Unlimited Uploads', 'Speaker ID', 'SRT/VTT Export'], buttonText: 'Get started', buttonVariant: 'contained' },
  { title: 'Enterprise', price: '30', description: ['API Access', 'Custom Models', 'Priority Support'], buttonText: 'Contact us', buttonVariant: 'outlined' },
];

export default function LandingPricing() {
  return (
    <Container id="pricing" sx={{ py: 10 }}>
      <Typography variant="h2" align="center" sx={{ mb: 8 }}>Pricing</Typography>
      <Grid container spacing={4} alignItems="flex-end">
        {tiers.map((tier) => (
          <Grid item key={tier.title} xs={12} md={4}>
            <Card sx={{ p: 2, gap: 2, border: tier.title === 'Pro' ? '1px solid #90caf9' : undefined }}>
              <CardHeader title={tier.title} subheader={tier.subheader} titleTypographyProps={{ align: 'center' }} subheaderTypographyProps={{ align: 'center' }} action={tier.title === 'Pro' ? <StarIcon /> : null} />
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'baseline', mb: 2 }}>
                  <Typography component="h2" variant="h3">${tier.price}</Typography>
                  <Typography variant="h6" color="text.secondary">/mo</Typography>
                </Box>
                <ul>{tier.description.map((line) => <Typography component="li" variant="subtitle1" align="center" key={line}>{line}</Typography>)}</ul>
              </CardContent>
              <CardActions><Button fullWidth variant={tier.buttonVariant as any}>{tier.buttonText}</Button></CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
