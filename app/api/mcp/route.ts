import { NextRequest, NextResponse } from "next/server"

const memoryStore = new Map<string, any>()

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { method, params } = body

    switch (method) {
      case "initialize":
        return NextResponse.json({
          protocolVersion: "2024-11-05",
          capabilities: {
            tools: {},
          },
          serverInfo: {
            name: "lifeos-memory",
            version: "1.0.0",
          },
        })

      case "tools/list":
        return NextResponse.json({
          tools: [
            {
              name: "memory_set",
              description: "Store a value in memory with a key",
              inputSchema: {
                type: "object",
                properties: {
                  key: { type: "string", description: "Storage key" },
                  value: { type: "string", description: "Value to store" },
                },
                required: ["key", "value"],
              },
            },
            {
              name: "memory_get",
              description: "Retrieve a value from memory by key",
              inputSchema: {
                type: "object",
                properties: {
                  key: { type: "string", description: "Storage key" },
                },
                required: ["key"],
              },
            },
            {
              name: "memory_list",
              description: "List all stored keys",
              inputSchema: {
                type: "object",
                properties: {},
              },
            },
          ],
        })

      case "tools/call":
        const { name, arguments: args } = params

        if (name === "memory_set") {
          memoryStore.set(args.key, args.value)
          return NextResponse.json({
            content: [
              {
                type: "text",
                text: `Stored value for key: ${args.key}`,
              },
            ],
          })
        }

        if (name === "memory_get") {
          const value = memoryStore.get(args.key)
          return NextResponse.json({
            content: [
              {
                type: "text",
                text: value !== undefined ? `Value: ${value}` : `No value found for key: ${args.key}`,
              },
            ],
          })
        }

        if (name === "memory_list") {
          const keys = Array.from(memoryStore.keys())
          return NextResponse.json({
            content: [
              {
                type: "text",
                text: keys.length > 0 ? `Stored keys: ${keys.join(", ")}` : "No keys stored",
              },
            ],
          })
        }

        return NextResponse.json({ error: "Unknown tool" }, { status: 400 })

      default:
        return NextResponse.json({ error: "Unknown method" }, { status: 400 })
    }
  } catch (error) {
    console.error("MCP Error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
