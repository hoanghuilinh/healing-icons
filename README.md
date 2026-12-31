# Healing Icons

Open source icon library: 3,500+ icons in 4 styles (Outline, Outline Duo, Fill, Fill Duo), on a 24px grid with a 2px stroke.

Website: https://healing-icons.vercel.app

## Packages

| Package | Version |
|---|---|
| [@healing-icons/react](packages/react) | [![npm](https://img.shields.io/npm/v/@healing-icons/react?color=059669)](https://www.npmjs.com/package/@healing-icons/react) |
| [@healing-icons/vue](packages/vue) | [![npm](https://img.shields.io/npm/v/@healing-icons/vue?color=059669)](https://www.npmjs.com/package/@healing-icons/vue) |
| [@healing-icons/svelte](packages/svelte) | [![npm](https://img.shields.io/npm/v/@healing-icons/svelte?color=059669)](https://www.npmjs.com/package/@healing-icons/svelte) |

Docs: https://healing-icons.vercel.app/docs/#packages

## Develop

```bash
npm install
npm run dev      # builds icon data, then starts http://localhost:3000
npm run build    # static site in out/
```

Icons live in `icons/<style>/<category>/<name>.svg`. `npm run icons` optimizes them and writes a report to `reports/icons-report.md`.

## License

MIT, for both the icons and the code. See [LICENSE](LICENSE).

Interface design based on [Kubai Icons](https://icons.kubai.design/) by Kubai087, used with permission.
