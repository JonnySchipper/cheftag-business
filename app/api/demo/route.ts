import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { name, restaurant, email, phone, locations, message } = body;

    // Validate required fields
    if (!name || !restaurant || !email) {
      return NextResponse.json(
        { error: "Name, restaurant, and email are required" },
        { status: 400 }
      );
    }

    // Log the submission (can be extended to email/service later)
    console.log("Demo request received:", {
      name,
      restaurant,
      email,
      phone,
      locations,
      message,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json(
      { success: true, message: "Demo request received" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Demo API error:", error);
    return NextResponse.json(
      { error: "Failed to process demo request" },
      { status: 500 }
    );
  }
}
