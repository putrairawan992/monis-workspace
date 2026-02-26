## monis.rent — Workspace Builder

Interactive workspace configurator: pick a desk, choose a chair, add accessories, and visually preview the setup before renting.

## Getting Started

Install dependencies and run the dev server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Features

- Desk selection (2+ options)
- Chair selection (2+ options)
- Accessories with limits (monitors, lamp, plants, etc.)
- Live visual preview that updates as you change the setup
- Checkout modal with itemized summary + monthly total

## Deploy (Vercel)

1. Push this project to GitHub (this folder is the app root).
2. In Vercel, import the GitHub repository.
3. Set:
   - Framework Preset: Next.js
   - Root Directory: `monis-workspace`
4. Deploy.

## GitHub collaborator

Add `monis-bot` as a collaborator on the GitHub repository.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
