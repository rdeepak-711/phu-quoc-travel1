import { NextResponse } from "next/server";
// import dbConnect from "@/lib/mongodb";
// import Inquiry from "@/lib/models/Inquiry";

export async function POST(request: Request) {
    try {
        // await dbConnect();
        const body = await request.json();

        // Basic validation
        if (!body.name || !body.email || !body.phone) {
            return NextResponse.json(
                { success: false, error: "Missing required fields" },
                { status: 400 }
            );
        }

        // const inquiry = await Inquiry.create(body);

        // Mock delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log("Mock Inquiry Received:", body);

        return NextResponse.json({ success: true, message: "Inquiry received (Mock)" }, { status: 201 });
    } catch (error) {
        console.error("Inquiry Error:", error);
        return NextResponse.json(
            { success: false, error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
