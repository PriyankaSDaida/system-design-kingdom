const realm = {
  requestsPerSecond: 4240,
  p95LatencyMs: 142,
  errorRate: 0.02,
  status: "healthy",
  landmarks: 8,
  lesson: "The First Request",
};
export async function GET() {
  return Response.json({
    data: realm,
    generatedAt: "2026-07-15T00:00:00.000Z",
  });
}
