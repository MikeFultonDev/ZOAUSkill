#!/usr/bin/env node

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListResourcesRequestSchema,
  ListToolsRequestSchema,
  ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import * as fs from "fs/promises";
import * as path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Define the documentation structure
interface DocResource {
  uri: string;
  name: string;
  description: string;
  mimeType: string;
  filePath: string;
}

// Map of all ZOAU documentation resources
const ZOAU_DOCS: DocResource[] = [
  {
    uri: "zoau://docs/README",
    name: "ZOAU Overview",
    description: "Main README with ZOAU Python API overview and getting started guide",
    mimeType: "text/markdown",
    filePath: "README.md",
  },
  {
    uri: "zoau://docs/INDEX",
    name: "Documentation Index",
    description: "Complete index of all ZOAU modules and their functions",
    mimeType: "text/markdown",
    filePath: "INDEX.md",
  },
  {
    uri: "zoau://docs/QUICK_REFERENCE",
    name: "Quick Reference Guide",
    description: "Quick reference for common ZOAU operations and patterns",
    mimeType: "text/markdown",
    filePath: "QUICK_REFERENCE.md",
  },
  {
    uri: "zoau://docs/modules/datasets",
    name: "Datasets Module",
    description: "Documentation for zoautil_py.datasets - working with z/OS datasets",
    mimeType: "text/markdown",
    filePath: "modules/datasets.md",
  },
  {
    uri: "zoau://docs/modules/jobs",
    name: "Jobs Module",
    description: "Documentation for zoautil_py.jobs - submitting and managing z/OS jobs",
    mimeType: "text/markdown",
    filePath: "modules/jobs.md",
  },
  {
    uri: "zoau://docs/modules/mvscmd",
    name: "MVS Command Module",
    description: "Documentation for zoautil_py.mvscmd - executing MVS commands",
    mimeType: "text/markdown",
    filePath: "modules/mvscmd.md",
  },
  {
    uri: "zoau://docs/modules/opercmd",
    name: "Operator Command Module",
    description: "Documentation for zoautil_py.opercmd - executing operator commands",
    mimeType: "text/markdown",
    filePath: "modules/opercmd.md",
  },
  {
    uri: "zoau://docs/modules/members",
    name: "Members Module",
    description: "Documentation for zoautil_py.members - working with dataset members",
    mimeType: "text/markdown",
    filePath: "modules/members.md",
  },
  {
    uri: "zoau://docs/modules/gdgs",
    name: "GDGs Module",
    description: "Documentation for zoautil_py.gdgs - working with Generation Data Groups",
    mimeType: "text/markdown",
    filePath: "modules/gdgs.md",
  },
  {
    uri: "zoau://docs/modules/volumes",
    name: "Volumes Module",
    description: "Documentation for zoautil_py.volumes - working with z/OS volumes",
    mimeType: "text/markdown",
    filePath: "modules/volumes.md",
  },
  {
    uri: "zoau://docs/modules/exceptions",
    name: "Exceptions Module",
    description: "Documentation for zoautil_py.exceptions - ZOAU exception classes",
    mimeType: "text/markdown",
    filePath: "modules/exceptions.md",
  },
  {
    uri: "zoau://docs/modules/classes",
    name: "Classes Module",
    description: "Documentation for zoautil_py.classes - ZOAU data classes and types",
    mimeType: "text/markdown",
    filePath: "modules/classes.md",
  },
  {
    uri: "zoau://docs/modules/zoau_io",
    name: "ZOAU I/O Module",
    description: "Documentation for zoautil_py.zoau_io - I/O operations for z/OS",
    mimeType: "text/markdown",
    filePath: "modules/zoau_io.md",
  },
  {
    uri: "zoau://docs/modules/zsystem",
    name: "Z System Module",
    description: "Documentation for zoautil_py.zsystem - z/OS system information and operations",
    mimeType: "text/markdown",
    filePath: "modules/zsystem.md",
  },
];

// Get the workspace root directory (parent of build directory)
function getWorkspaceRoot(): string {
  // When running from build/index.js, go up one level to workspace root
  return path.resolve(__dirname, "..");
}

// Read a documentation file
async function readDocFile(filePath: string): Promise<string> {
  const workspaceRoot = getWorkspaceRoot();
  const fullPath = path.join(workspaceRoot, filePath);
  
  try {
    const content = await fs.readFile(fullPath, "utf-8");
    return content;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      throw new Error(`Documentation file not found: ${filePath}`);
    }
    throw error;
  }
}

// Create and configure the MCP server
const server = new Server(
  {
    name: "zoau-mcp-server",
    version: "1.0.0",
  },
  {
    capabilities: {
      resources: {},
    },
  }
);

// Handler for listing available resources
server.setRequestHandler(ListResourcesRequestSchema, async () => {
  return {
    resources: ZOAU_DOCS.map((doc) => ({
      uri: doc.uri,
      name: doc.name,
      description: doc.description,
      mimeType: doc.mimeType,
    })),
  };
});

// Handler for reading a specific resource
server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
  const uri = request.params.uri;
  
  // Find the requested resource
  const resource = ZOAU_DOCS.find((doc) => doc.uri === uri);
  
  if (!resource) {
    throw new Error(`Resource not found: ${uri}`);
  }
  
  try {
    const content = await readDocFile(resource.filePath);
    
    return {
      contents: [
        {
          uri: resource.uri,
          mimeType: resource.mimeType,
          text: content,
        },
      ],
    };
  } catch (error) {
    throw new Error(
      `Failed to read resource ${uri}: ${(error as Error).message}`
    );
  }
});

// Start the server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  
  // Log to stderr so it doesn't interfere with MCP communication
  console.error("ZOAU MCP Server running on stdio");
  console.error(`Workspace root: ${getWorkspaceRoot()}`);
  console.error(`Exposing ${ZOAU_DOCS.length} documentation resources`);
}

main().catch((error) => {
  console.error("Fatal error in main():", error);
  process.exit(1);
});

// Made with Bob
