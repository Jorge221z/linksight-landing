import { NextResponse } from "next/server"
import { extractCountryFromHeaders } from "@/lib/regional-pricing-utils"

export const runtime = "edge"

export function GET(request: Request) {
  const country = extractCountryFromHeaders(request.headers)
  return NextResponse.json(
    { country },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    },
  )
}
