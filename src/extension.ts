import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';

// Template content for default files
const TEMPLATES = {
  'curl.txt': (apiName: string) => `# cURL Example
# Replace with your actual API endpoint and parameters

curl -X GET "https://api.example.com/${apiName}" \\
  -H "Authorization: Bearer <your-token>" \\
  -H "Content-Type: application/json"
`,
  'response.json': () => `{
  "// Note": "Paste a real API response here as a reference"
}
`,
  'info.md': (apiName: string) => `# ${apiName}

## Purpose
(Describe what this API does)

## Request
- Method: (GET/POST/PUT/DELETE...)
- URL: https://api.example.com/${apiName}

## Parameters
| Name | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
|      |      |          |         |             |

## Response
Brief description of the response structure.

## Notes
- 
`
};

export function activate(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand(
    'apiNotes.createApiFolder',
    async (uri?: vscode.Uri) => {
      // 1. Get configuration
      const config = vscode.workspace.getConfiguration('apiNotesHelper');
      const enableTemplates = config.get<boolean>('enableTemplates', true);
      const filesList = config.get<string[]>('files', ['curl.txt', 'response.json', 'info.md']);

      // 2. Determine base path
      let basePath: string | undefined;

      if (uri && uri.fsPath) {
        const stat = fs.statSync(uri.fsPath);
        basePath = stat.isDirectory() ? uri.fsPath : path.dirname(uri.fsPath);
      } else {
        const folders = vscode.workspace.workspaceFolders;
        if (!folders || folders.length === 0) {
          vscode.window.showErrorMessage('Please open a folder first.');
          return;
        }
        basePath = folders[0].uri.fsPath;
      }

      // 3. Get API name from user
      const apiName = await vscode.window.showInputBox({
        prompt: 'Enter API name (folder name)',
        placeHolder: 'getUserList',
        validateInput: (value: string) => {
          if (!value.trim()) {
            return 'Name cannot be empty';
          }
          if (/[\\/:*?"<>|]/.test(value)) {
            return 'Name cannot contain \\ / : * ? " < > |';
          }
          return null;
        }
      });

      if (!apiName) {
        return; // User cancelled
      }

      const folderPath = path.join(basePath, apiName);

      if (fs.existsSync(folderPath)) {
        vscode.window.showWarningMessage(`Folder already exists: ${folderPath}`);
        return;
      }

      // 4. Create folder
      fs.mkdirSync(folderPath, { recursive: true });

      // 5. Create files based on configuration
      const defaultFiles = ['curl.txt', 'response.json', 'info.md'];
      let firstFileToOpen: string | undefined;

      for (const fileName of filesList) {
        const filePath = path.join(folderPath, fileName);
        let content = '';

        // Check if this is a default file and templates are enabled
        if (enableTemplates && defaultFiles.includes(fileName)) {
          const templateFn = TEMPLATES[fileName as keyof typeof TEMPLATES];
          if (templateFn) {
            content = templateFn(apiName);
          }
        }

        fs.writeFileSync(filePath, content, { encoding: 'utf8' });

        // Mark the first info.md or the first file to open
        if (!firstFileToOpen && (fileName === 'info.md' || !firstFileToOpen)) {
          firstFileToOpen = filePath;
        }
      }

      // 6. Show success message and open first file
      vscode.window.showInformationMessage(`API folder created: ${folderPath}`);
      
      if (firstFileToOpen) {
        const doc = await vscode.workspace.openTextDocument(firstFileToOpen);
        vscode.window.showTextDocument(doc);
      }
    }
  );

  context.subscriptions.push(disposable);
}

export function deactivate() {}
