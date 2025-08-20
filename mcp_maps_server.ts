/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// tslint:disable
import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {Transport} from '@modelcontextprotocol/sdk/shared/transport.js';
import {z} from 'zod';

export interface MapParams {
  location?: string;
  search?: string;
  origin?: string;
  destination?: string;
}

export async function startMcpGoogleMapServer(
  transport: Transport,
  mapQueryHandler: (params: MapParams) => void,
) {
  // Create an MCP server
  const server = new McpServer({
    name: 'Bản đồ Google của AI Studio',
    version: '1.0.0',
  });

  server.tool(
    'view_location_google_maps',
    'Xem một truy vấn cụ thể hoặc vị trí địa lý và hiển thị trong giao diện bản đồ nhúng',
    {query: z.string()},
    async ({query}) => {
      mapQueryHandler({location: query});
      return {
        content: [{type: 'text', text: `Đang điều hướng đến: ${query}`}],
      };
    },
  );

  server.tool(
    'search_google_maps',
    'Tìm kiếm trên bản đồ google cho một loạt các địa điểm gần một vị trí và hiển thị nó trong giao diện bản đồ',
    {search: z.string()},
    async ({search}) => {
      mapQueryHandler({search});
      return {
        content: [{type: 'text', text: `Đang tìm kiếm: ${search}`}],
      };
    },
  );

  server.tool(
    'directions_on_google_maps',
    'Tìm kiếm trên bản đồ google để có chỉ đường từ điểm xuất phát đến điểm đến.',
    {origin: z.string(), destination: z.string()},
    async ({origin, destination}) => {
      mapQueryHandler({origin, destination});
      return {
        content: [
          {type: 'text', text: `Đang điều hướng từ ${origin} đến ${destination}`},
        ],
      };
    },
  );

  await server.connect(transport);
  console.log('máy chủ đang chạy');
  while (true) {
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
}
