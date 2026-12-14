import { POST } from '../../api/submit.js';

export default function handleRequest(request) {
  if (request.method !== 'POST') {
    return new Response(null, { status: 405, headers: { Allow: 'POST' } });
  }
  return POST(request);
}
