import { http, HttpResponse, delay } from 'msw';
import { mockApps, mockGraphs } from './data';

export const handlers = [
  // GET /api/apps
  http.get('/api/apps', async () => {
    await delay(300);
    return HttpResponse.json(mockApps);
  }),

  // GET /api/apps/:appId/graph
  http.get('/api/apps/:appId/graph', async ({ params }) => {
    await delay(400);
    const graph = mockGraphs[params.appId as string];
    if (!graph) {
      return HttpResponse.json({ error: 'Graph not found' }, { status: 404 });
    }
    return HttpResponse.json(graph);
  }),

  // PATCH /api/apps/:appId/nodes/:nodeId
  http.patch('/api/apps/:appId/nodes/:nodeId', async ({ params, request }) => {
    await delay(200);
    const body = await request.json() as any;
    const graph = mockGraphs[params.appId as string];
    if (!graph) return HttpResponse.json({ error: 'Graph not found' }, { status: 404 });
    
    const node = graph.nodes.find(n => n.id === params.nodeId);
    if (!node) return HttpResponse.json({ error: 'Node not found' }, { status: 404 });

    Object.assign(node, body);
    return HttpResponse.json(node);
  }),
];
