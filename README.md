# AI-assisted portfolio review

A product design experiment by Ekaterina Melnikova built with TensorPass AI Connect, React and TypeScript.

[Live integration](https://kate-mel-portfolio-tensorpass.vercel.app/?guide=live) · [Interactive prototype](https://kate-mel-portfolio-tensorpass.vercel.app/?guide=preview&tour=match)

In either version, click **Ask about my experience and projects** at the bottom of the page to open the guide.

## What can a recruiter do here?

Paste a public job description, see supporting evidence and gaps, and explore the recommended projects directly on the page. The chat collapses while you move between matches. Select the project name in the bottom bar to return to the conversation.

## Try the prototype

No account, extension or credits required. The three scenarios use sample responses, local keyword matching and simulated connection states.

1. [Match](https://kate-mel-portfolio-tensorpass.vercel.app/?guide=preview&tour=match) — choose **View 3 matching projects** and navigate with the arrows.
2. [Connect](https://kate-mel-portfolio-tensorpass.vercel.app/?guide=preview&tour=connect) — try the wallet flow, including approval, denial and closing the window.
3. [Retry](https://kate-mel-portfolio-tensorpass.vercel.app/?guide=preview&tour=recover) — resend a question after a simulated provider failure.

## Live integration

The three curated examples run locally. Custom questions use the available guest allowance or a connected account. Only submit public information. The page and AI provider can read the chat. Free providers may use questions for training.

The model receives portfolio facts and up to four prior exchanges. Its only tool selects up to three known project IDs. The site handles navigation and links. If the provider cannot answer, local keyword matches are labeled separately.

## Run locally

Use Node.js and pnpm. Run `pnpm install --frozen-lockfile` and `pnpm dev`. Open http://127.0.0.1:4617/?guide=preview&tour=match for the prototype or http://127.0.0.1:4617/?guide=live for the integration.

For guest answers and TensorPass sign-in, set VITE_TENSORPASS_SITE_KEY to your public [site key](https://plan.tensorpass.app/sites) in .env.local or your deployment environment. Never put personal provider credentials in the frontend.

Run `pnpm lint` for type checking and `pnpm build` for the production build.
