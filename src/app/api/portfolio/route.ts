import { client } from "../../../../sanity/lib/client";
import { TATTOOS_QUERY } from "../../../../sanity/lib/queries";

export const revalidate = 300;

export async function GET() {
  return Response.json(await client.fetch(TATTOOS_QUERY));
}
