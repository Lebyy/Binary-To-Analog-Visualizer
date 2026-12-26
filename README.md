<h1 align="center">Binary to Analog Transmissions Visualizer</h1>
<p align="center">
  <img src="assets/banner.svg" alt="Binary to Analog Visualizer banner: turn a bit stream into message, carrier, ASK, FSK, and PSK waveform images" width="100%">
</p>
<p align="center">
  <img alt="Next.js 13.0.2" src="https://img.shields.io/badge/Next.js-13.0.2-000000?style=for-the-badge&logo=nextdotjs&logoColor=white">
  <img alt="React 18.2" src="https://img.shields.io/badge/React-18.2-087EA4?style=for-the-badge&logo=react&logoColor=white">
  <img alt="TypeScript 4.8" src="https://img.shields.io/badge/TypeScript-4.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white">
  <img alt="napi-rs canvas 0.1.30" src="https://img.shields.io/badge/canvas-0.1.30-64748B?style=for-the-badge">
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-green?style=for-the-badge"></a>
</p>

A small website that visualizes binary-to-analog transmissions of a given bit stream. It uses Next.js and an API route with `@napi-rs/canvas` to render the waveform image.

[Live version](https://btoa-visualizer.lebyy.me/) · [Repository](https://github.com/Lebyy/Binary-To-Analog-Visualizer)

## 🧭 How it works

<p align="center">
  <img src="assets/flow.svg" alt="Flow: a bit stream is validated, drawn by @napi-rs/canvas as message, carrier, ASK, FSK, and PSK waveforms, and returned as a downloadable base64 PNG image." width="100%">
</p>

## ✨ Features

- Accepts bit streams containing only `0`, `1`, and whitespace.
- Rejects streams longer than 1,000 bits.
- Draws message, carrier, ASK, FSK, and PSK rows.
- Returns a base64 PNG from `pages/api/generate.ts` and displays it in the page.
- Offers a **Download Image** button for the generated waveform.

## 🚀 Development

```sh
npm install
npm run dev
```

Open `http://localhost:3000` and submit a bit stream such as `0 1 1 0`.

## 📦 Production build

```sh
npm install
npm run build
npm run start
```

## 📝 License

MIT. See [`LICENSE`](LICENSE).

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/)
- [Canvas (`@napi-rs/canvas`)](https://registry.npmjs.org/@napi-rs%2Fcanvas)
- [TypeScript](https://www.typescriptlang.org/)
- [MIT License](https://choosealicense.com/licenses/mit/)

Wave icons created by Freepik - Flaticon. (The original credit link returned 403 to curl, so the credit is kept as text.)

## 🤝 Contact

Raise an [issue](https://github.com/Lebyy/Binary-To-Analog-Visualizer/issues); contributions are welcome via fork and pull request.
