import { getVerificationRepository } from "@/lib/verification/repository";

/**
 * GET /api/verification/:propertyId — the verification record for a property.
 * Wraps the repository, so the response shape is production-final; only the
 * data source behind it changes from dev seed to live.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ propertyId: string }> },
) {
  const { propertyId } = await params;
  const record = await getVerificationRepository().getRecord(propertyId);
  if (!record) {
    return Response.json(
      { error: "No verification record for this property." },
      { status: 404 },
    );
  }
  return Response.json(record);
}
