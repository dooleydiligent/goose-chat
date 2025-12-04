# goose README

This is the README for your extension "goose". After writing up a brief description, we recommend including the following sections.

## Features

Describe specific features of your extension including screenshots of your extension in action. Image paths are relative to this README file.

For example if there is an image subfolder under your extension project workspace:

\!\[feature X\]\(images/feature-x.png\)

> Tip: Many popular extensions utilize animations. This is an excellent way to show off your extension! We recommend short, focused animations that are easy to follow.

## Requirements

If you have any requirements or dependencies, add a section describing those and how to install and configure them.

## Extension Settings

Include if your extension adds any VS Code settings through the `contributes.configuration` extension point.

For example:

This extension contributes the following settings:

* `myExtension.enable`: Enable/disable this extension.
* `myExtension.thing`: Set to `blah` to do something.

## Known Issues

Calling out known issues can help limit users opening duplicate issues against your extension.

## Release Notes

Users appreciate release notes as you update your extension.

### 1.0.0

Initial release of ...

### 1.0.1

Fixed issue #.

### 1.1.0

Added features X, Y, and Z.

---

## Following extension guidelines

Ensure that you've read through the extensions guidelines and follow the best practices for creating your extension.

* [Extension Guidelines](https://code.visualstudio.com/api/references/extension-guidelines)

## Working with Markdown

You can author your README using Visual Studio Code. Here are some useful editor keyboard shortcuts:

* Split the editor (`Cmd+\` on macOS or `Ctrl+\` on Windows and Linux).
* Toggle preview (`Shift+Cmd+V` on macOS or `Shift+Ctrl+V` on Windows and Linux).
* Press `Ctrl+Space` (Windows, Linux, macOS) to see a list of Markdown snippets.

## For more information

* [Visual Studio Code's Markdown Support](http://code.visualstudio.com/docs/languages/markdown)
* [Markdown Syntax Reference](https://help.github.com/articles/markdown-basics/)

**Enjoy!**

# Goose Chat Extension

> **⚠️  Do *not* modify `coding-rules.md`.**  The file contains the project’s design constraints and must remain unchanged.

This repository contains a VS Code extension that turns a running Llama‑server (the one in the `llama.cpp` folder) into a coding assistant that lives inside the editor.

---

## Project Overview

The extension is built from scratch using TypeScript and the VS Code Extension API.  It exposes a **Chat** view in the Activity‑Bar, backed by a **Llama‑server** that implements an HTTP JSON API.  The extension communicates with the server via REST and forwards user prompts to the LLM.  The response is shown in the same view.

### Key Features

| Feature | Description |
|---------|-------------|
| **Chat UI** | A lightweight webview panel that displays a conversation with the model. |
| **REST integration** | Sends prompts to `{{serverUrl}}/api/chat` and receives the model’s reply. |
| **Configurable server URL** | Set the LLM host in the VS Code settings (`gooseChat.serverUrl`). |
| **Activity‑Bar container** | Uses `dooley-diligent.gif` as the icon for the Goose‑Chat container. |
| **Function calling (future)** | The LLM can be extended to call functions or tools if the server supports it. |
| **Multimodal support (future)** | Images or code snippets can be added once the server exposes such endpoints. |

---

## Architecture Diagram

:::mermaid
graph TD
    A[VS Code] -->|Command: `Open Goose Chat`| B[Extension]
    B --> C[Webview Panel]
    C -->|postMessage| B
    B -->|fetch POST /api/chat| D[Llama Server (llama.cpp)]
    D -->|JSON Response| B
    B -->|postMessage| C
:::

---

## Folder Structure

```
/home/lane/git/goose/
├─ dooley-diligent.gif            ← Icon for the Activity‑Bar view
├─ package.json                    ← Extension manifest
├─ tsconfig.json                   ← TypeScript compiler config
├─ src/
│  └─ extension.ts                 ← Main extension source code
├─ coding-rules.md                 ← Project constraints (do not edit)
└─ llama.cpp/                      ← Reference LLM implementation
```

---

## Prerequisites

* **Node.js** (v18 or newer)
* **npm** (bundled with Node)
* **VS Code** (latest stable) – for development & testing
* **Llama‑server** – Build the server from the `llama.cpp` folder or use an existing binary that exposes the `/api/chat` endpoint.

---

## Installation & Build

```bash
# 1. Clone the repo
git clone https://github.com/your-org/goose.git
cd goose

# 2. Install dependencies
npm install

# 3. Compile TypeScript
npm run compile
```

The compiled JavaScript will be in `out/extension.js`.

### Launch in Extension Development Host

Open the project folder in VS Code and press <kbd>F5</kbd>.  This opens a new Extension Development Host window where the extension is loaded.

---

## Configuration

Open **Settings** (`Ctrl+,`) → **Extensions** → **Goose Chat**:

| Setting | Description | Default |
|---------|-------------|---------|
| `gooseChat.serverUrl` | Base URL of the Llama server to connect to. | `http://localhost:8080` |

If your server runs on a different host or port, change this value accordingly.

---

## Usage

1. Start the Llama‑server.
2. In the Extension Development Host (or any VS Code window with the extension enabled), click the **Goose Chat** icon in the Activity‑Bar.
3. A new panel titled *Goose Chat* opens.
4. Type a prompt in the textarea and press **Send** or hit **Ctrl+Enter**.
5. The model’s reply will appear below the prompt.

The extension uses `fetch` in the webview, so the server must support CORS or the extension must be served from the same origin.  The `Content‑Security‑Policy` header is set to allow inline scripts with a nonce.

---

## Development

### Adding Function Calling

If the Llama‑server supports function calling (e.g., via OpenAI’s function‑calling API), modify the `_handleChatRequest` method to include a `functions` array in the request body and handle the `function_call` response type in the webview.

### Adding Multimodal Support

For image or code‑snippet responses, extend the webview’s `postMessage` handling to render `<img>` tags or code blocks.  The server must expose these formats via the API.

### Testing

No automated tests are included yet.  Manual testing can be performed by running the extension and sending various prompts.

---

## Contributing

Pull requests are welcome!  Please follow the project's coding rules as specified in `coding-rules.md`.

1. Fork the repository.
2. Create a new branch (`git checkout -b feature/x`).
3. Commit your changes.
4. Open a PR against the `main` branch.

---

## License

MIT © 2025 – see the `LICENSE` file.

---

*Happy coding!*
# Goose Chat Extension

> **⚠️  Do *not* modify `coding-rules.md`.**  The file contains the project’s design constraints and must remain unchanged.

This repository contains a VS Code extension that turns a running Llama‑server (the one in the `llama.cpp` folder) into a coding assistant that lives inside the editor.

---

## Project Overview

The extension is built from scratch using TypeScript and the VS Code Extension API. It exposes a **Chat** view in the Activity‑Bar, backed by a **Llama‑server** that implements an HTTP JSON API. The extension communicates with the server via REST and forwards user prompts to the LLM. The response is shown in the same view.

### Key Features

| Feature | Description |
|---------|-------------|
| **Chat UI** | A lightweight webview panel that displays a conversation with the model. |
| **REST integration** | Sends prompts to `{{serverUrl}}/api/chat` and receives the model’s reply. |
| **Configurable server URL** | Set the LLM host in the VS Code settings (`gooseChat.serverUrl`). |
| **Activity‑Bar container** | Uses `dooley-diligent.gif` as the icon for the Goose‑Chat container. |
| **Function calling (future)** | The LLM can be extended to call functions or tools if the server supports it. |
| **Multimodal support (future)** | Images or code snippets can be added once the server exposes such endpoints. |

---

## Architecture Diagram

:::mermaid
graph TD
    A[VS Code] -->|Command: `Open Goose Chat`| B[Extension]
    B --> C[Webview Panel]
    C -->|postMessage| B
    B -->|fetch POST /api/chat| D[Llama Server (llama.cpp)]
    D -->|JSON Response| B
    B -->|postMessage| C
:::

---

## Folder Structure

```
/home/lane/git/goose/
├─ dooley-diligent.gif            ← Icon for the Activity‑Bar view
├─ package.json                    ← Extension manifest
├─ tsconfig.json                   ← TypeScript compiler config
├─ src/
│  └─ extension.ts                 ← Main extension source code
├─ coding-rules.md                 ← Project constraints (do not edit)
└─ llama.cpp/                      ← Reference LLM implementation
```

---

## Prerequisites

* **Node.js** (v18 or newer)
* **npm** (bundled with Node)
* **VS Code** (latest stable) – for development & testing
* **Llama‑server** – Build the server from the `llama.cpp` folder or use an existing binary that exposes the `/api/chat` endpoint.

---

## Installation & Build

```bash
# 1. Clone the repo
git clone https://github.com/your-org/goose.git
cd goose

# 2. Install dependencies
npm install

# 3. Compile TypeScript
npm run compile
```

The compiled JavaScript will be in `out/extension.js`.

### Launch in Extension Development Host

Open the project folder in VS Code and press <kbd>F5</kbd>.  This opens a new Extension Development Host window where the extension is loaded.

---

## Configuration

Open **Settings** (`Ctrl+,`) → **Extensions** → **Goose Chat**:

| Setting | Description | Default |
|---------|-------------|---------|
| `gooseChat.serverUrl` | Base URL of the Llama server to connect to. | `http://localhost:8080` |

If your server runs on a different host or port, change this value accordingly.

---

## Usage

1. Start the Llama‑server.
2. In the Extension Development Host (or any VS Code window with the extension enabled), click the **Goose Chat** icon in the Activity‑Bar.
3. A new panel titled *Goose Chat* opens.
4. Type a prompt in the textarea and press **Send** or hit **Ctrl+Enter**.
5. The model’s reply will appear below the prompt.

The extension uses `fetch` in the webview, so the server must support CORS or the extension must be served from the same origin.  The `Content‑Security‑Policy` header is set to allow inline scripts with a nonce.

---

## Development

### Adding Function Calling

If the Llama‑server supports function calling (e.g., via OpenAI’s function‑calling API), modify the `_handleChatRequest` method to include a `functions` array in the request body and handle the `function_call` response type in the webview.

### Adding Multimodal Support

For image or code‑snippet responses, extend the webview’s `postMessage` handling to render `<img>` tags or code blocks.  The server must expose these formats via the API.

### Testing

No automated tests are included yet.  Manual testing can be performed by running the extension and sending various prompts.

---

## Contributing

Pull requests are welcome!  Please follow the project's coding rules as specified in `coding-rules.md`.

1. Fork the repository.
2. Create a new branch (`git checkout -b feature/x`).
3. Commit your changes.
4. Open a PR against the `main` branch.

---

## License

MIT © 2025 – see the `LICENSE` file.

---

*Happy coding!*