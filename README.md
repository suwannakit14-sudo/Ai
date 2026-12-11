# ZENYA AI — GitHub Pages Edition

A static AI-chat interface prototype with simulated Gemini and OpenAI provider modes. No backend, server, build step, or API key is required.

## Important: Demo mode

This project currently uses **sample/demo responses** from `assets/js/models.js`. Selecting Gemini or OpenAI changes the demo label and response persona only. It does **not** send requests to Google or OpenAI and is not a real AI model.

All conversations are stored in the visitor's browser using `localStorage`. They are not synchronized across devices.

## Deploy to GitHub Pages

1. Create a GitHub repository named `zenya-ai` (or another name).
2. Upload all files and folders from this project. Make sure `index.html` is at the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for GitHub Pages to publish. Your site will appear at `https://YOUR-USERNAME.github.io/zenya-ai/`.

For a repository named `YOUR-USERNAME.github.io`, the site is published at the root domain.

## Features

- Responsive chat interface
- Demo provider switcher: Google Gemini / OpenAI
- Simulated assistant responses
- Local conversation history
- New chat and clear history
- Markdown-like formatting and code blocks
- Copy assistant responses
- Dark/light appearance
- No dependencies or build tools

## Project structure

```text
zenya-ai/
├── index.html
├── README.md
├── LICENSE
└── assets/
    ├── css/style.css
    ├── js/app.js
    ├── js/models.js
    ├── js/storage.js
    └── images/logo.svg
```

## Connecting a real AI model later

GitHub Pages is static hosting and cannot securely store private API keys. Do not hard-code a personal OpenAI or Gemini API key in this repository. A public frontend key can be extracted by visitors and abused.

To connect real AI while keeping GitHub Pages as the only hosting platform, a visitor can optionally enter their own API key in their own browser, but this exposes that key to the browser environment and requires careful consent and handling. A safer production architecture uses a server-side proxy/backend, which is outside the GitHub-Pages-only constraint.

## License

MIT — see `LICENSE`.
