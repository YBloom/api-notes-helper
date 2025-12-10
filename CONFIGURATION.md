# Configuration Examples

## Basic Configuration

Add these settings to your VS Code `settings.json`:

### Enable Templates (Default)

```json
{
  "apiNotesHelper.enableTemplates": true
}
```

### Disable Templates (Create Empty Files)

```json
{
  "apiNotesHelper.enableTemplates": false
}
```

## Customizing Files

### Default Files

```json
{
  "apiNotesHelper.files": [
    "curl.txt",
    "response.json",
    "info.md"
  ]
}
```

### Add Custom Files

```json
{
  "apiNotesHelper.files": [
    "curl.txt",
    "response.json",
    "info.md",
    "test.js",
    "notes.txt",
    "README.md"
  ]
}
```

### Minimal Setup (Only Documentation)

```json
{
  "apiNotesHelper.files": [
    "README.md",
    "notes.txt"
  ],
  "apiNotesHelper.enableTemplates": false
}
```

### For Testing Workflows

```json
{
  "apiNotesHelper.files": [
    "request.json",
    "response.json",
    "test.spec.js",
    "README.md"
  ],
  "apiNotesHelper.enableTemplates": false
}
```

### For REST API Documentation

```json
{
  "apiNotesHelper.enableTemplates": true,
  "apiNotesHelper.files": [
    "curl.txt",
    "request.json",
    "response.json",
    "info.md",
    "examples.md"
  ]
}
```

### For GraphQL

```json
{
  "apiNotesHelper.files": [
    "query.graphql",
    "variables.json",
    "response.json",
    "info.md"
  ],
  "apiNotesHelper.enableTemplates": false
}
```

## Template Behavior

### Default Files with Templates

When `enableTemplates` is `true`, these files get template content:

- `curl.txt` - cURL command example
- `response.json` - JSON response placeholder
- `info.md` - Markdown documentation template

### Custom Files

Any file not in the default list will be created **empty**, regardless of the `enableTemplates` setting.

Examples of custom files:
- `test.js`
- `notes.txt`
- `request.json`
- `schema.graphql`
- Any other filename you specify

## Accessing Settings

### Via UI

1. Open Settings: `Ctrl+,` (Windows/Linux) or `Cmd+,` (macOS)
2. Search for: "API Notes Helper"
3. Modify settings directly

### Via settings.json

1. Open Command Palette: `Ctrl+Shift+P` (Windows/Linux) or `Cmd+Shift+P` (macOS)
2. Type: "Preferences: Open Settings (JSON)"
3. Add configuration:

```json
{
  // ... your other settings ...
  
  "apiNotesHelper.enableTemplates": true,
  "apiNotesHelper.files": [
    "curl.txt",
    "response.json",
    "info.md"
  ]
}
```

## Workspace vs User Settings

### User Settings (Global)

Applies to all your VS Code projects.

File location:
- Windows: `%APPDATA%\Code\User\settings.json`
- macOS: `~/Library/Application Support/Code/User/settings.json`
- Linux: `~/.config/Code/User/settings.json`

### Workspace Settings (Project-specific)

Applies only to the current workspace.

File location: `.vscode/settings.json` in your project root

Example `.vscode/settings.json`:

```json
{
  "apiNotesHelper.enableTemplates": true,
  "apiNotesHelper.files": [
    "curl.txt",
    "response.json",
    "info.md",
    "test.spec.js"
  ]
}
```

## Pro Tips

### Team Consistency

Commit `.vscode/settings.json` to your repository so all team members use the same configuration:

```json
{
  "apiNotesHelper.files": [
    "curl.txt",
    "request.json",
    "response.json",
    "README.md"
  ]
}
```

### Different Projects, Different Configs

Use workspace settings for project-specific needs:

- REST API project: Include `curl.txt`, `response.json`
- GraphQL project: Include `query.graphql`, `variables.json`
- Testing project: Include `test.spec.js`, `mock-data.json`
