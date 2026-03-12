# Deploying Angular with Serverless to Vercel

This guide explains how to deploy an Angular application using a serverless approach on [Vercel](https://vercel.com/).

## Prerequisites

- [Node.js](https://nodejs.org/) installed
- [Angular CLI](https://angular.io/cli) installed
- [Vercel CLI](https://vercel.com/download) installed
- A Vercel account

## Steps

### 1. Build Angular App

```bash
ng build --output-path=dist
```

### 2. Prepare for Serverless

- Ensure your `dist` folder contains the production build.
- Optionally, add a `vercel.json` file for custom configuration:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### 3. Deploy to Vercel

```bash
vercel --prod
```

- Follow the prompts to link or create a new Vercel project.
- Vercel will automatically detect the static build and deploy it serverlessly.

## Notes

- For SSR (Angular Universal), use [@nguniversal/express-engine](https://angular.io/guide/universal) and configure a custom server in `api/` directory.
- For static sites, the above steps are sufficient.

## References

- [Vercel Docs: Angular](https://vercel.com/docs/frameworks/angular)
- [Angular Deployment Guide](https://angular.io/guide/deployment)
- [Serverless Functions on Vercel](https://vercel.com/docs/functions/serverless-functions)
