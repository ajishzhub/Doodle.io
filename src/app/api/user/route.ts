import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json(); // ✅ Only once
    const { name, email, image } = body;
    console.log("API called with:", body);

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json({
        message: "User already exists",
        user: existingUser,
      });
    }

    const newUser = await prisma.user.create({
      data: { name, email, image },
    });

    console.log("New user created:", newUser); // Debug log
    return NextResponse.json({ message: "User created", user: newUser });
  } catch (error) {
    console.error("User creation error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
