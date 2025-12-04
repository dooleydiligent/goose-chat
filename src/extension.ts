import { text } from 'stream/consumers';
import * as vscode from 'vscode';

// Activation: registers the chat command and creates a panel when invoked
export function activate(context: vscode.ExtensionContext) {
  console.log('Goose Chat Extension is now active!');

  const disposable = vscode.commands.registerCommand('goose.openChat', () => {
    GooseChatPanel.createOrShow(context.extensionUri);
  });

  context.subscriptions.push(disposable);
}

export function deactivate() { }

class GooseChatPanel {
  public static currentPanel: GooseChatPanel | undefined;
  public static readonly viewType = 'gooseChat';

  private readonly _panel: vscode.WebviewPanel;
  private readonly _extensionUri: vscode.Uri;
  private _disposables: vscode.Disposable[] = [];

  public static createOrShow(extensionUri: vscode.Uri) {
    const column = vscode.window.activeTextEditor ? vscode.window.activeTextEditor.viewColumn : undefined;

    if (GooseChatPanel.currentPanel) {
      GooseChatPanel.currentPanel._panel.reveal(column);
      return;
    }

    const panel = vscode.window.createWebviewPanel(
      GooseChatPanel.viewType,
      'Goose Chat',
      column || vscode.ViewColumn.One,
      {
        enableScripts: true,
        retainContextWhenHidden: true
      }
    );

    GooseChatPanel.currentPanel = new GooseChatPanel(panel, extensionUri);
  }

  private constructor(panel: vscode.WebviewPanel, extensionUri: vscode.Uri) {
    this._panel = panel;
    this._extensionUri = extensionUri;

    this._update();

    this._panel.onDidDispose(() => this.dispose(), null, this._disposables);

    this._panel.webview.onDidReceiveMessage(
      message => {
        switch (message.command) {
          case 'chatRequest':
            this._handleChatRequest(message.text);
            break;
        }
      },
      null,
      this._disposables
    );
  }

  public dispose() {
    GooseChatPanel.currentPanel = undefined;
    this._panel.dispose();
    while (this._disposables.length) {
      const x = this._disposables.pop();
      if (x) {
        x.dispose();
      }
    }
  }

  private _update() {
    const webview = this._panel.webview;
    this._panel.webview.html = this._getHtmlForWebview(webview);
  }

  private _getHtmlForWebview(webview: vscode.Webview) {
    const nonce = getNonce();
    const serverUrl = vscode.workspace.getConfiguration('gooseChat').get<string>('serverUrl') || 'http://localhost:8080';

    return `
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8" />
                <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'nonce-${nonce}'; style-src 'unsafe-inline';" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <title>Goose Chat</title>
                <style>
                    body { font-family: sans-serif; margin: 0; padding: 0; }
                    #chat { height: 80vh; overflow-y: auto; padding: 10px; background: #f5f5f5; }
                    #inputArea { display: flex; padding: 10px; }
                    #inputArea textarea { flex: 1; }
                    #inputArea button { margin-left: 5px; }
                </style>
            </head>
            <body>
                <div id="chat"></div>
                <div id="inputArea">
                    <textarea id="input" rows="3"></textarea>
                    <button id="send">Send</button>
                </div>
                <script nonce="${nonce}">
                    const vscode = acquireVsCodeApi();
                    const serverUrl = '${serverUrl}';
                    const sendBtn = document.getElementById('send');
                    const input = document.getElementById('input');
                    const chatDiv = document.getElementById('chat');

                    function appendMessage(sender, text) {
                        const p = document.createElement('p');
                        p.innerHTML = '<strong>sender:</strong> ${text}';
                        chatDiv.appendChild(p);
                        chatDiv.scrollTop = chatDiv.scrollHeight;
                    }

                    sendBtn.addEventListener('click', () => {
                        const text = input.value.trim();
                        if (!text) return;
                        appendMessage('You', text);
                        vscode.postMessage({ command: 'chatRequest', text });
                        input.value = '';
                    });

                    window.addEventListener('message', event => {
                        const message = event.data;
                        switch (message.command) {
                            case 'chatResponse':
                                appendMessage('Goose', message.text);
                                break;
                        }
                    });
                </script>
            </body>
            </html>`;
  }

  private async _handleChatRequest(userInput: string) {
    const serverUrl = vscode.workspace.getConfiguration('gooseChat').get<string>('serverUrl') || 'http://localhost:8080';
    try {
      const response = await fetch(`${serverUrl}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userInput })
      });
      const data: any = await response.json();
      const text = data?.response ?? 'No response';
      this._panel.webview.postMessage({ command: 'chatResponse', text });
    } catch (e) {
      console.error(e);
      this._panel.webview.postMessage({ command: 'chatResponse', text: 'Error communicating with server' });
    }
  }
}

function getNonce() {
  let text = '';
  const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  for (let i = 0; i < 32; i++) {
    text += possible.charAt(Math.floor(Math.random() * possible.length));
  }
  return text;
}
