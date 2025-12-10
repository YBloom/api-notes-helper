# API Notes Helper

[English](#english) | [中文](#chinese)

<a name="english"></a>

## English

A VSCode extension to quickly create API folder structures with documentation templates.

### Features

- 🚀 Right-click to create API folders instantly
- 📝 Auto-generate documentation files with templates
- ⚙️ Fully customizable file templates
- 🎯 Support for custom file creation
- 🌐 Multi-language template support

### Installation

#### From VS Code Marketplace

1. Open VS Code
2. Press `Ctrl+P` / `Cmd+P`
3. Type: `ext install your-publisher-name.api-notes-helper`
4. Press Enter

#### From VSIX File

Download the latest `.vsix` file from [Releases](https://github.com/your-username/api-notes-helper/releases) and install it manually.

### Usage

1. Right-click on any folder or file in the Explorer
2. Select **"API: Create API Folder"**
3. Enter the API name (e.g., `getUserList`)
4. The extension will create:

```
your-api-name/
├── curl.txt         # curl command examples
├── response.json    # API response sample
└── notes.md          # API documentation
```

### Configuration

Open VS Code Settings (`Ctrl+,` / `Cmd+,`) and search for "API Notes Helper":

#### Enable/Disable Templates

```json
{
  "apiNotesHelper.enableTemplates": true
}
```

Set to `false` to create empty files without template content.

#### Customize File List

```json
{
  "apiNotesHelper.files": [
    "curl.txt",
    "response.json",
    "notes.md",
    "test.js",
    "notes.txt"
  ]
}
```

Default files (`curl.txt`, `response.json`, `notes.md`) support templates. Custom files will be created empty.

### Template Content

When templates are enabled, files are created with the following default content:

**curl.txt**
```bash
# cURL Example
# Replace with your actual API endpoint and parameters

curl -X GET "https://api.example.com/your-api-name" \
  -H "Authorization: Bearer <your-token>" \
  -H "Content-Type: application/json"
```

**response.json**
```json
{
  "// Note": "Paste a real API response here as a reference"
}
```

**notes.md**
```markdown
# API Name

## Purpose
(Describe what this API does)

## Request
- Method: (GET/POST/PUT/DELETE...)
- URL: https://api.example.com/your-api-name

## Parameters
| Name | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
|      |      |          |         |             |

## Response
Brief description of the response structure.

## Notes
- 
```

### Development

#### Setup

```bash
# Clone the repository
git clone https://github.com/your-username/api-notes-helper.git
cd api-notes-helper

# Install dependencies
npm install

# Compile TypeScript
npm run compile
```

#### Debug

1. Open the project in VS Code
2. Press `F5` to launch Extension Development Host
3. Test the extension in the new window

#### Build

```bash
# Install vsce
npm install -g @vscode/vsce

# Package extension
vsce package
```

### Commands

- `npm run compile` - Compile TypeScript
- `npm run watch` - Watch mode compilation
- `npm run lint` - Run ESLint

### Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### License

MIT License - see the [LICENSE](LICENSE) file for details.

### Links

- [GitHub Repository](https://github.com/your-username/api-notes-helper)
- [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=your-publisher-name.api-notes-helper)
- [Report Issues](https://github.com/your-username/api-notes-helper/issues)

---

<a name="chinese"></a>

## 中文

一个用于快速创建 API 文件夹结构和文档模板的 VSCode 扩展。

### 功能特性

- 🚀 右键即可快速创建 API 文件夹
- 📝 自动生成带模板的文档文件
- ⚙️ 完全可自定义的文件模板
- 🎯 支持自定义文件创建
- 🌐 多语言模板支持

### 安装方式

#### 从 VS Code 市场安装

1. 打开 VS Code
2. 按下 `Ctrl+P` / `Cmd+P`
3. 输入: `ext install your-publisher-name.api-notes-helper`
4. 按回车

#### 从 VSIX 文件安装

从 [Releases](https://github.com/your-username/api-notes-helper/releases) 下载最新的 `.vsix` 文件并手动安装。

### 使用方法

1. 在资源管理器中右键点击任意文件夹或文件
2. 选择 **"API: 新建 API 文件夹"**
3. 输入 API 名称（例如：`getUserList`）
4. 扩展将自动创建：

```
your-api-name/
├── curl.txt         # curl 命令示例
├── response.json    # API 响应样本
└── notes.md          # API 文档说明
```

### 配置选项

打开 VS Code 设置（`Ctrl+,` / `Cmd+,`）并搜索 "API Notes Helper"：

#### 启用/禁用模板

```json
{
  "apiNotesHelper.enableTemplates": true
}
```

设置为 `false` 可创建空文件，不包含模板内容。

#### 自定义文件列表

```json
{
  "apiNotesHelper.files": [
    "curl.txt",
    "response.json",
    "notes.md",
    "test.js",
    "notes.txt"
  ]
}
```

默认文件（`curl.txt`、`response.json`、`notes.md`）支持模板。自定义文件将创建为空文件。

### 模板内容

启用模板时，文件将使用以下默认内容创建：

**curl.txt**
```bash
# cURL 示例
# 请替换为实际的 API 端点和参数

curl -X GET "https://api.example.com/your-api-name" \
  -H "Authorization: Bearer <your-token>" \
  -H "Content-Type: application/json"
```

**response.json**
```json
{
  "// 说明": "在此粘贴真实的 API 响应作为参考"
}
```

**notes.md**
```markdown
# API 名称

## 作用
（描述此 API 的功能）

## 请求信息
- Method: （GET/POST/PUT/DELETE...）
- URL: https://api.example.com/your-api-name

## 参数
| 名称 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
|      |      |      |        |      |

## 返回格式
简要说明返回结构。

## 备注
- 
```

### 开发说明

#### 环境搭建

```bash
# 克隆仓库
git clone https://github.com/your-username/api-notes-helper.git
cd api-notes-helper

# 安装依赖
npm install

# 编译 TypeScript
npm run compile
```

#### 调试

1. 在 VS Code 中打开项目
2. 按 `F5` 启动扩展开发主机
3. 在新窗口中测试扩展

#### 构建

```bash
# 安装 vsce
npm install -g @vscode/vsce

# 打包扩展
vsce package
```

### 开发命令

- `npm run compile` - 编译 TypeScript
- `npm run watch` - 监听模式编译
- `npm run lint` - 运行 ESLint

### 贡献

欢迎贡献！请随时提交 Pull Request。

### 许可证

MIT 许可证 - 详见 [LICENSE](LICENSE) 文件。

### 相关链接

- [GitHub 仓库](https://github.com/your-username/api-notes-helper)
- [VS Code 市场](https://marketplace.visualstudio.com/items?itemName=your-publisher-name.api-notes-helper)
- [问题反馈](https://github.com/your-username/api-notes-helper/issues)
