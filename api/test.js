export default function handler(req, res) {
  res.setHeader('content-type', 'application/json');
  res.end(JSON.stringify({ ok: 1, url: req.url, method: req.method }));
}
