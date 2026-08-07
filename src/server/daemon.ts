import http from 'http';

const PORT = 9422;

export interface ExtractedPayload {
  platform: string;
  problem: {
    id: number | null;
    title: string | null;
    titleSlug: string | null;
    difficulty: string | null;
    tags: string[] | null;
    url: string | null;
    language: string | null;
  };
  submission: {
    submissionId: number | null;
    status: string | null;
    runtime: string | null;
    runtimePercentile: number | null;
    memory: string | null;
    memoryPercentile: number | null;
    timestamp: number | null;
    language: string | null;
    code: string | null;
  };
  solution: {
    id: string | null;
    timeComplexity: string | null;
    spaceComplexity: string | null;
    readmeContent: string | null;
  };
}

const payloadHistory: ExtractedPayload[] = [];
const sseClients: Set<http.ServerResponse> = new Set();

const server = http.createServer((req, res) => {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const url = req.url || '';

  // Delete payload history item endpoint
  if ((req.method === 'DELETE' || req.method === 'POST') && url.startsWith('/api/payloads/delete')) {
    const parsedUrl = new URL(url, `http://localhost:${PORT}`);
    const deleteId = parseInt(parsedUrl.searchParams.get('id') || '0', 10);
    if (deleteId > 0) {
      for (let i = payloadHistory.length - 1; i >= 0; i--) {
        if (payloadHistory[i].problem?.id === deleteId) {
          payloadHistory.splice(i, 1);
        }
      }
      console.log(`[LeetSync Daemon] Deleted Problem #${deleteId} from daemon payload history.`);
    }
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, deletedId: deleteId }));
    return;
  }

  // SSE Stream endpoint for React Dashboard
  if (req.method === 'GET' && url === '/api/events') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    });

    res.write(`data: ${JSON.stringify({ type: 'CONNECTED', message: 'Daemon Bridge Connected' })}\n\n`);
    sseClients.add(res);

    req.on('close', () => {
      sseClients.delete(res);
    });
    return;
  }

  // Get payload history for initial load
  if (req.method === 'GET' && url === '/api/payloads') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, payloads: payloadHistory }));
    return;
  }

  // Chrome Extension POST payload sync endpoint
  if (req.method === 'POST' && url === '/api/sync') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk.toString();
    });

    req.on('end', () => {
      try {
        const payload: ExtractedPayload = JSON.parse(body);
        payloadHistory.push(payload);

        console.log(`[LeetSync Daemon] Received Accepted Payload for Problem: "${payload.problem.title}" (#${payload.problem.id})`);

        // Broadcast to all connected React Dashboard SSE clients in real time
        const eventData = `data: ${JSON.stringify({ type: 'NEW_SUBMISSION', payload })}\n\n`;
        for (const client of sseClients) {
          client.write(eventData);
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, message: 'Payload synced to Web Dashboard' }));
      } catch (err) {
        console.error('[LeetSync Daemon] Invalid JSON payload received', err);
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: 'Invalid JSON' }));
      }
    });
    return;
  }

  // Health check endpoint
  if (req.method === 'GET' && url === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', daemon: 'LeetSync Core Bridge', port: PORT }));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not Found' }));
});

server.listen(PORT, () => {
  console.log(`🚀 LeetSync Daemon Server listening on http://localhost:${PORT}`);
});
