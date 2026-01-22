import * as vscode from 'vscode';

// IPv4 pattern: matches standard dotted decimal notation
const IPV4_REGEX = /\b(\d{1,3}\.\d{1,3}\.\d{1,3})\.(\d{1,3})\b/g;

// URL pattern: matches http:// or https:// URLs
const URL_REGEX = /(https?):\/\//gi;

// Defang: last octet for IPs, hxxp for protocols, [.] for dots in domains
function defang(text: string): string {
  return text
    // Defang IPv4: replace last dot only (8.8.8.8 → 8.8.8[.]8)
    .replace(IPV4_REGEX, '$1[.]$2')
    // Defang URLs: http → hxxp, https → hxxps
    .replace(URL_REGEX, (_, protocol) => `${protocol.replace(/t/gi, 'x')}://`)
    // Defang dots in domain names (letter followed by dot, not digit.digit)
    .replace(/([a-zA-Z])\.([a-zA-Z])/g, '$1[.]$2');
}

// Refang: reverse all defanging
function refang(text: string): string {
  return text
    // Refang [.] → .
    .replace(/\[\.\]/g, '.')
    // Refang hxxp → http, hxxps → https
    .replace(/hxxps?:\/\//gi, (match) => match.replace(/x/gi, 't'));
}

export function activate(context: vscode.ExtensionContext) {
  const defangCommand = vscode.commands.registerCommand('defang.selection', () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      return;
    }

    const selection = editor.selection;
    if (selection.isEmpty) {
      vscode.window.showInformationMessage('No text selected. Select text to defang.');
      return;
    }

    const selectedText = editor.document.getText(selection);
    const defangedText = defang(selectedText);

    editor.edit((editBuilder) => {
      editBuilder.replace(selection, defangedText);
    });
  });

  const refangCommand = vscode.commands.registerCommand('refang.selection', () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      return;
    }

    const selection = editor.selection;
    if (selection.isEmpty) {
      vscode.window.showInformationMessage('No text selected. Select text to refang.');
      return;
    }

    const selectedText = editor.document.getText(selection);
    const refangedText = refang(selectedText);

    editor.edit((editBuilder) => {
      editBuilder.replace(selection, refangedText);
    });
  });

  context.subscriptions.push(defangCommand, refangCommand);
}

export function deactivate() {}
