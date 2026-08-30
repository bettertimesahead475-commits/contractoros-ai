export default async function handler() {
  return Response.json({
    ok: true,
    service: 'contractoros-ai',
    timestamp: new Date().toISOString(),
  })
}
