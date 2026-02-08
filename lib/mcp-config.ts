import { MCPTransport } from "@tambo-ai/react/mcp"

export const mcpServers = [
  {
    name: "memory",
    description: "In-memory key-value store for persisting user data across sessions",
    url: "http://localhost:3000/api/mcp",
    transport: MCPTransport.HTTP,
  },
]
