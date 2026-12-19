export const env = {
  apiUrl: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/v1',
  appName: process.env.NEXT_PUBLIC_APP_NAME ?? 'GDG Mining Platform',
} as const;
