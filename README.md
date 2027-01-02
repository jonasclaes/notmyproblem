# NotMyProblem

[![Deploy to Cloudflare Workers](https://img.shields.io/badge/Deploy%20to-Cloudflare%20Workers-blue)](https://developers.cloudflare.com/workers/)

**NotMyProblem** is a satire website designed to humorously generate reasons why something is not your problem. Built using SvelteKit and deployed on Cloudflare Workers, the site leverages Cloudflare's D1 database and AI bindings to deliver witty and entertaining content.

## 🚀 Features

- **SvelteKit Framework**: Powered by SvelteKit, offering a responsive and snappy user experience.
- **Cloudflare Workers**: Hosted on Cloudflare Workers, ensuring fast and secure global delivery.
- **Cloudflare D1**: Utilizes Cloudflare's D1 serverless database to store quotes.
- **AI Bindings**: Integrates Cloudflare's AI bindings to craft clever and comical excuses.

## 🌐 Live Site

Check out the fun at [https://notmyproblem.cloud](https://notmyproblem.cloud)

## 🛠️ Getting Started

### Prerequisites

Before getting started, make sure you have:

- [Node.js](https://nodejs.org/) (see `.node-version`)
- [pnpm](https://pnpm.io/)
- A Cloudflare account. Run `pnpm exec cf auth login` once, because Workers AI is always called remotely.

### Installation

1. **Clone the Repository**:

   ```bash
   git clone https://github.com/jonasclaes/notmyproblem.git
   cd notmyproblem
   ```

2. **Install Dependencies**:

   ```bash
   pnpm install
   ```

3. **Create the local database**:

   ```bash
   pnpm run db:migrate --local
   ```

   Local data now lives in `.cloudflare/state`. An older checkout keeps its data in `.wrangler/state`, which is no longer read.

4. **Run the Development Server**:

   ```bash
   pnpm dev
   ```

   Visit [http://localhost:5173](http://localhost:5173) to see the app in action.

### Deploying

The Worker is configured in `cloudflare.config.ts`. Build and deploy it with:

```bash
pnpm run deploy
```

Database migrations are not applied by a deploy. Apply them to the production database with `pnpm run db:migrate`.

## 🤝 Contributing

We welcome contributions! Please feel free to open a Pull Request or submit issues.

## 📄 License

This project is licensed under the Apache 2.0 License. See the [LICENSE](LICENSE) file for more information.

## 📧 Contact

For any questions or feedback, reach out to [jonasclaes](https://github.com/jonasclaes) at [jonas@jonasclaes.be](mailto:jonas@jonasclaes.be).
