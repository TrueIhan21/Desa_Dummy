import { NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { adminDb } from "@/lib/firebaseAdmin";

type ComplaintPayload = {
  name?: string;
  phone?: string;
  category?: string;
  message?: string;
};

export async function POST(request: Request) {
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

  const payload = (await request.json()) as ComplaintPayload;

  const name = payload.name?.trim();
  const phone = payload.phone?.trim();
  const category = payload.category?.trim();
  const message = payload.message?.trim();

  if (!name || !phone || !category || !message) {
    return NextResponse.json(
      { message: "Lengkapi semua kolom sebelum mengirim." },
      { status: 400 }
    );
  }

  try {
    await adminDb.collection("complaints").add({
      name,
      phone,
      category,
      message,
      createdAt: FieldValue.serverTimestamp(),
    });
  } catch (error) {
    console.error("Failed to save complaint", error);
    return NextResponse.json(
      { message: "Pengaduan gagal disimpan. Coba lagi." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    message:
      "Pengaduan sudah diterima. Tim desa akan memproses dan menghubungi Anda.",
  });
}
