import { NextResponse } from "next/server";
import { adminDb } from "@/lib/firebaseAdmin";
import { defaultVillageData } from "@/lib/villageData";

export async function POST() {
  if (!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
    return NextResponse.json(
      { message: "Firebase belum dikonfigurasi. Isi .env.local terlebih dulu." },
      { status: 503 }
    );
  }

  if (!adminDb) {
    return NextResponse.json(
      {
        message:
          "Firebase Admin belum dikonfigurasi. Isi FIREBASE_SERVICE_ACCOUNT_KEY.",
      },
      { status: 503 }
    );
  }

  try {
    await adminDb.collection("site").doc("home").set(defaultVillageData, {
      merge: true,
    });

    return NextResponse.json({
      message: "Data awal berhasil dimasukkan ke Firestore.",
    });
  } catch (error) {
    console.error("Failed to seed Firestore", error);
    return NextResponse.json(
      { message: "Gagal mengisi data awal." },
      { status: 500 }
    );
  }
}
