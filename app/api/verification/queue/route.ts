import { getVerificationRepository } from "@/lib/verification/repository";

/** GET /api/verification/queue — records with checks still pending. */
export async function GET() {
  const queue = await getVerificationRepository().listQueue();
  return Response.json(queue);
}
