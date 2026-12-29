# Affirm Momentum

Recently, Affirm announced that the FDIC approved Affirm's deposit insurance application to establish Affirm Bank. This creates an opportunity for Affirm to convert existing loanpayers into depositors holding a savings account with new Affirm Bank accounts or an Affirm Money account. This repository demonstrates a customer experience designed to convert a loanpayer into a depositor. This customer experience flow is called Affirm Momentum. Affirm Momentum showcases the customer journey starting from the moment a borrower makes their final payment on an Affirm loan. The flow guides a user to ultimately open a simulated Affirm Money account. This codebase comes with a video demonstration and an experiment brief designed to evaluate the success of Affirm Momentum in production to make a Scale or Kill Decision!

Affirm Momentum is built with React, TypeScript, Vite and CSS. All examples are fictional and run in memory. No bank connection, tracking or credentials are used.

## Run

Use Node 22. Run `npm ci`, then `npm run dev`. For static hosting run `npm run build` and serve the dist directory.

## GitHub Pages

Create a public repository and push this folder's contents, including .github, to main. In Settings → Pages choose GitHub Actions. Run Publish Momentum once under Actions. Later pushes to main build and deploy the app. The relative asset paths support a repository subdirectory.

## Demo

Pay off the laptop, explore a contribution amount, choose a goal, review, consent, and simulate account opening. Restart restores the initial state. See [the experiment brief](EXPERIMENT.md) for proposed evaluation criteria.
