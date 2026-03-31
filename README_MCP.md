# ZOAU MCP Server

An MCP (Model Context Protocol) server that exposes ZOAU (Z Open Automation Utilities) Python API documentation as resources. This allows AI assistants like Claude to access comprehensive ZOAU documentation directly.

## Overview

This MCP server provides access to 14 documentation resources covering all aspects of the ZOAU Python API:

- **Main Documentation**: README, Index, and Quick Reference
- **Module Documentation**: datasets, jobs, mvscmd, opercmd, members, gdgs, volumes, exceptions, classes, zoau_io, and zsystem

Each resource is accessible via a `zoau://docs/` URI scheme and returns markdown-formatted documentation.

## Installation

### Prerequisites

- Node.js 18 or higher
- npm or yarn

### Setup

1. **Install dependencies:**

```bash
npm install
```

2. **Build the TypeScript code:**

```bash
npm run build
```

This will compile the TypeScript source in `src/` to JavaScript in `build/`.

3. **Verify the build:**

```bash
npm start
```

The server should start and log to stderr (it won't produce output on stdout as it uses stdio for MCP communication).

## Configuration

### For Roo Cline (VS Code Extension)

Add the following configuration to your Roo Cline MCP settings:

**Location:** VS Code Settings → Extensions → Roo Cline → MCP Servers

```json
{
  "mcpServers": {
    "zoau-docs": {
      "command": "node",
      "args": [
        "/Users/fultonm/Documents/Development/ZOAUSkill/build/index.js"
      ],
      "disabled": false,
      "alwaysAllow": []
    }
  }
}
```

**Important:** Replace `/Users/fultonm/Documents/Development/ZOAUSkill` with the absolute path to your ZOAUSkill workspace directory.

### For Claude Desktop

Add to your Claude Desktop configuration file:

**macOS:** `~/Library/Application Support/Claude/claude_desktop_config.json`
**Windows:** `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "zoau-docs": {
      "command": "node",
      "args": [
        "/absolute/path/to/ZOAUSkill/build/index.js"
      ]
    }
  }
}
```

### For Other MCP Clients

The server uses stdio transport and can be configured with any MCP client that supports it:

```json
{
  "command": "node",
  "args": ["<absolute-path-to-workspace>/build/index.js"]
}
```
## Configuration for IBM Bob (AI Assistant)

**IBM Bob** is an advanced AI assistant mode available in Roo Cline that provides enhanced capabilities for software development tasks. To enable IBM Bob to access ZOAU documentation through this MCP server, you need to configure the MCP server in Roo Cline's settings.

### What is IBM Bob?

IBM Bob is a specialized AI assistant mode in Roo Cline designed for software engineers. It has extensive knowledge of programming languages, frameworks, and best practices. By connecting IBM Bob to this ZOAU MCP server, the assistant gains direct access to comprehensive ZOAU Python API documentation, enabling it to:

- Provide accurate code examples using ZOAU APIs
- Answer questions about z/OS automation with ZOAU
- Help debug ZOAU-related code issues
- Suggest best practices for z/OS operations

### Configuration Steps

1. **Open Roo Cline MCP Settings:**
   - In VS Code, go to Settings (⌘+, on macOS or Ctrl+, on Windows/Linux)
   - Navigate to Extensions → Roo Cline → MCP Servers
   - Or use the command palette (⌘+Shift+P / Ctrl+Shift+P) and search for "Roo Cline: MCP Settings"

2. **Add the ZOAU MCP Server:**

   Add the following configuration to your MCP servers list:

   ```json
   {
     "mcpServers": {
       "zoau-docs": {
         "command": "node",
         "args": [
           "/Users/fultonm/Documents/Development/ZOAUSkill/build/index.js"
         ],
         "disabled": false,
         "alwaysAllow": []
       }
     }
   }
   ```

   **Important:** Replace `/Users/fultonm/Documents/Development/ZOAUSkill` with the absolute path to your ZOAUSkill workspace directory.

3. **Restart Roo Cline:**
   - After saving the configuration, restart Roo Cline or reload VS Code
   - The MCP server will automatically start when IBM Bob is activated

### How IBM Bob Uses ZOAU Documentation

Once configured, IBM Bob can access ZOAU documentation in several ways:

- **Automatic Context:** When you ask questions about ZOAU, IBM Bob will automatically retrieve relevant documentation
- **Code Generation:** IBM Bob can reference the documentation to generate accurate ZOAU code snippets
- **API Exploration:** IBM Bob can list and explain available ZOAU modules and functions
- **Best Practices:** IBM Bob can provide guidance based on the documentation's examples and patterns

### Example Interactions

After configuration, you can interact with IBM Bob like this:

```
You: "How do I create a sequential dataset using ZOAU?"
IBM Bob: [Accesses zoau://docs/modules/datasets and provides accurate code example]

You: "Show me how to submit a JCL job"
IBM Bob: [Accesses zoau://docs/modules/jobs and explains the job submission API]

You: "What exceptions can ZOAU raise?"
IBM Bob: [Accesses zoau://docs/modules/exceptions and lists all exception classes]
```

### Special Considerations for AI Assistant Usage

- **Resource Efficiency:** IBM Bob will only access documentation resources when needed, not loading all documentation at once
- **Context Awareness:** The assistant maintains context across conversations, so it can reference previously accessed documentation
- **Mode Switching:** IBM Bob operates in different modes (Code, Architect, Ask, etc.). The ZOAU documentation is available in all modes
- **Always Current:** Since the MCP server reads documentation files directly, IBM Bob always has access to the latest version of your ZOAU documentation

### Verification

To verify IBM Bob can access the ZOAU documentation:

1. Switch to IBM Bob mode in Roo Cline
2. Ask: "Can you list the available ZOAU documentation resources?"
3. IBM Bob should respond with a list of all 14 documentation resources
4. Try asking a specific question like: "How do I use the datasets module?"

If IBM Bob cannot access the documentation, check the troubleshooting section below.


## Available Resources

The server exposes the following resources:

| URI | Name | Description |
|-----|------|-------------|
| `zoau://docs/README` | ZOAU Overview | Main README with API overview and getting started guide |
| `zoau://docs/INDEX` | Documentation Index | Complete index of all modules and functions |
| `zoau://docs/QUICK_REFERENCE` | Quick Reference Guide | Quick reference for common operations |
| `zoau://docs/modules/datasets` | Datasets Module | Working with z/OS datasets |
| `zoau://docs/modules/jobs` | Jobs Module | Submitting and managing z/OS jobs |
| `zoau://docs/modules/mvscmd` | MVS Command Module | Executing MVS commands |
| `zoau://docs/modules/opercmd` | Operator Command Module | Executing operator commands |
| `zoau://docs/modules/members` | Members Module | Working with dataset members |
| `zoau://docs/modules/gdgs` | GDGs Module | Working with Generation Data Groups |
| `zoau://docs/modules/volumes` | Volumes Module | Working with z/OS volumes |
| `zoau://docs/modules/exceptions` | Exceptions Module | ZOAU exception classes |
| `zoau://docs/modules/classes` | Classes Module | ZOAU data classes and types |
| `zoau://docs/modules/zoau_io` | ZOAU I/O Module | I/O operations for z/OS |
| `zoau://docs/modules/zsystem` | Z System Module | z/OS system information and operations |

## Usage

Once configured, the MCP server will automatically start when your MCP client (Roo Cline, Claude Desktop, etc.) initializes. The AI assistant can then:

1. **List available resources:**
   ```
   List all ZOAU documentation resources
   ```

2. **Read specific documentation:**
   ```
   Read the ZOAU datasets module documentation
   ```

3. **Search for information:**
   ```
   How do I create a dataset using ZOAU?
   ```

The AI will automatically access the appropriate documentation resources to answer your questions.

## Testing

### Manual Testing

You can test the server manually using the MCP Inspector tool:

```bash
npx @modelcontextprotocol/inspector node build/index.js
```

This will open a web interface where you can:
- List all available resources
- Read individual resources
- Inspect the server's capabilities

### Testing Resource Access

To verify a specific resource works:

1. Start the MCP Inspector (see above)
2. Click "List Resources" to see all available documentation
3. Click on any resource to read its content
4. Verify the markdown content is displayed correctly

## Troubleshooting

### Server Won't Start

- **Check Node.js version:** Ensure you have Node.js 18 or higher
  ```bash
  node --version
  ```

- **Rebuild the project:**
  ```bash
  npm run build
  ```

- **Check for errors in the build output**

### Resources Not Found

- **Verify workspace path:** The server looks for documentation files relative to the workspace root
- **Check file structure:** Ensure all documentation files exist in the expected locations:
  - `README.md`, `INDEX.md`, `QUICK_REFERENCE.md` in the root
  - Module files in `modules/` directory

### MCP Client Can't Connect

- **Check absolute path:** Ensure the path in your MCP configuration is absolute, not relative
- **Verify permissions:** Ensure the Node.js executable and build files are readable
- **Check logs:** Look for error messages in your MCP client's logs

## Development

### Project Structure

```
ZOAUSkill/
├── src/
│   └── index.ts          # Main MCP server implementation
├── build/                # Compiled JavaScript (generated)
│   └── index.js
├── modules/              # ZOAU module documentation
│   ├── datasets.md
│   ├── jobs.md
│   └── ...
├── README.md             # Main ZOAU documentation
├── INDEX.md              # Documentation index
├── QUICK_REFERENCE.md    # Quick reference guide
├── package.json          # Node.js package configuration
├── tsconfig.json         # TypeScript configuration
└── README_MCP.md         # This file
```

### Making Changes

1. Edit the TypeScript source in `src/index.ts`
2. Rebuild the project: `npm run build`
3. Restart your MCP client to pick up changes

### Adding New Resources

To add new documentation resources:

1. Add the documentation file to the workspace
2. Add a new entry to the `ZOAU_DOCS` array in `src/index.ts`:
   ```typescript
   {
     uri: "zoau://docs/your-new-doc",
     name: "Your New Doc",
     description: "Description of the new documentation",
     mimeType: "text/markdown",
     filePath: "path/to/your-new-doc.md",
   }
   ```
3. Rebuild: `npm run build`

## License

MIT

## Support

For issues or questions:
- Check the troubleshooting section above
- Review the MCP SDK documentation: https://github.com/modelcontextprotocol/sdk
- Ensure your ZOAU documentation files are up to date