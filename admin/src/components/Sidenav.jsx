import * as React from 'react';
import { createTheme, styled } from '@mui/material/styles';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import BarChartIcon from '@mui/icons-material/BarChart';
import DescriptionIcon from '@mui/icons-material/Description';
import LayersIcon from '@mui/icons-material/Layers';
import { AppProvider } from '@toolpad/core/AppProvider';
import { DashboardLayout } from '@toolpad/core/DashboardLayout';
import { PageContainer } from '@toolpad/core/PageContainer';
import { useNavigate, useLocation } from "react-router-dom";
import { Grid2 } from '@mui/material';

const NAVIGATION = [
  {
    kind: 'header',
    title: 'Main items',
  },
  {
    segment: 'dashboard',
    title: 'Dashboard',
    icon: <DashboardIcon />,
  },
  {
    segment: 'orders',
    title: 'Orders',
    icon: <ShoppingCartIcon />,
  },
  {
    kind: 'divider',
  },
  {
    kind: 'header',
    title: 'Analytics',
  },
  {
    segment: 'reports',
    title: 'Reports',
    icon: <BarChartIcon />,
    children: [
      {
        segment: 'sales',
        title: 'Sales',
        icon: <DescriptionIcon />,
      },
      {
        segment: 'traffic',
        title: 'Traffic',
        icon: <DescriptionIcon />,
      },
    ],
  },
  {
    segment: 'integrations',
    title: 'Integrations',
    icon: <LayersIcon />,
  },
];

const demoTheme = createTheme({
  colorSchemes: { light: true, dark: true },
  cssVariables: {
    colorSchemeSelector: 'class',
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 600,
      lg: 1200,
      xl: 1536,
    },
  },
});

const Skeleton = styled('div')(({ theme, height }) => ({
  backgroundColor: theme.palette.action.hover,
  borderRadius: theme.shape.borderRadius,
  height,
  content: '" "',
}));

export default function Sidenav({ children }) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <AppProvider
      navigation={NAVIGATION}
      router={{
        pathname: location.pathname,
        searchParams: new URLSearchParams(),
        navigate: (path) => navigate(path),
      }}
      theme={demoTheme}
    >
      <DashboardLayout>
        <PageContainer>
          <Grid2 container spacing={1}>
            <Grid2 xs={5} />
            <Grid2 xs={12}>
              <Skeleton height={14} />
            </Grid2>
            <Grid2 xs={12}>
              <Skeleton height={14} />
            </Grid2>
            <Grid2 xs={4}>
              <Skeleton height={100} />
            </Grid2>
            <Grid2 xs={8}>
              <Skeleton height={100} />
            </Grid2>
            <Grid2 xs={12}>
              <Skeleton height={150} />
            </Grid2>
            <Grid2 xs={12}>
              <Skeleton height={14} />
            </Grid2>
            <Grid2 xs={3}>
              <Skeleton height={100} />
            </Grid2>
            <Grid2 xs={3}>
              <Skeleton height={100} />
            </Grid2>
            <Grid2 xs={3}>
              <Skeleton height={100} />
            </Grid2>
            <Grid2 xs={3}>
              <Skeleton height={100} />
            </Grid2>
          </Grid2>
          {children}
        </PageContainer>
      </DashboardLayout>
    </AppProvider>
  );
}
