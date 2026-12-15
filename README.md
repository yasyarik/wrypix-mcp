# WryPix MCP Server (`https://wrypix.com/mcp`)

[![mcptry](https://mcptry.com/badge/io.github.yasyarik/wrypix)](https://mcptry.com/servers/io.github.yasyarik/wrypix) [![Listed on mcpservers.org](https://mcpservers.org/badge.svg)](https://mcpservers.org/servers/yasyarik/wrypix-mcp)

Official Model Context Protocol (MCP) server for **[WryPix — Animation, Cartoons, Mini-Series & Brand Film Studio](https://wrypix.com)**.

Connect WryPix to **ChatGPT Plugins, Claude Desktop, Claude Code, Cursor, Windsurf, or Gemini CLI** to calculate exact turnkey production quotes, inspect 2026 vertical/widescreen social video safe zones, and launch pre-filled animation briefs on [wrypix.com](https://wrypix.com).

## Live Remote Endpoint (Streamable HTTP)

```text
https://wrypix.com/mcp
```

No API key or authentication required — all tools are stateless and read-only.

## Available Tools

| Tool | Description |
|---|---|
| `estimate_animation_quote` | Exact turnkey pricing (USD/EUR), automatic volume discounts (up to −40%), scene count, delivery ETA, and a pre-filled `wrypix.com/#builder` URL. |
| `check_safe_zones` | Exact 2026 pixel safe-zone margins for Instagram Reels (1080×1920), IG 3:4 Profile Grid, TikTok, YouTube Shorts, and YouTube 16:9 Thumbnails + link to our [free browser Safe-Zone Checker](https://wrypix.com/tools/safe-zone-checker). |
| `get_studio_styles_and_formats` | Full catalog of WryPix's 6 signature animation styles (Guy Ritchie 3D, Warm Pixar 3D, Luxury CGI, Neo-Noir, Graphic Comic 2D, Wry Satire 3D), 5 formats, and [free creator tools](https://wrypix.com/tools). |

## Quick Setup

### Remote Streamable HTTP (Recommended — Claude, Cursor, ChatGPT, Windsurf)

```json
{
  "mcpServers": {
    "wrypix": {
      "type": "http",
      "url": "https://wrypix.com/mcp"
    }
  }
}
```

### Stdio Proxy (Node.js 18+)

```bash
node bin/wrypix-mcp.mjs
```

## Links

- Website & Interactive Builder: https://wrypix.com
- Free Studio Tools (Safe-Zone Checker, Style Preview, Storyboard AI): https://wrypix.com/tools
- 2026 Animation Cost Calculator: https://wrypix.com/3d-animation-cost-calculator
- Privacy Policy & Terms: https://wrypix.com/privacy
- Contact: hello@wrypix.com (Operated by YAS DEV, Kraków, Poland)
