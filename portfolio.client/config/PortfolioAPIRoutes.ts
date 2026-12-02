export const PortfolioAPIRoutes = {
  PORTFOLIO: '/portfolio',
  MESSAGES: '/portfolio/messages',
  ANALYTICS_HIRE: '/portfolio/analytics/hire',
  ANALYTICS_PROJECT: '/portfolio/analytics/project',
  ANALYTICS_VIEW: '/portfolio/analytics/view',
  UPLOAD_IMAGE: '/portfolio/upload-image',
} as const;

export type PortfolioAPIRoutes = typeof PortfolioAPIRoutes;
