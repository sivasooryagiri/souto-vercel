import { POST } from '../../api/work-with-us-submit.js';

export default function handleRequest(request) {
  if (request.method !== 'POST') {
    return new Response(null, { status: 405, headers: { Allow: 'POST' } });
  }
  return POST(request);
}
