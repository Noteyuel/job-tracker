"use server"

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import type { Status } from "@prisma/client";

const STATUSES: Status[] = ["APPLIED", "INTERVIEW", "OFFER", "REJECTED"]

export async function moveApplication(id: string, status: Status){
    const userId = await requireUserId()
    if (!STATUSES.includes(status)) return

    //put the card at the end of its new column
    const last = await prisma.application.aggregate({
        where: { userId, status },
        _max: { position: true},
    })

    await prisma.application.updateMany({
        where: { id, userId },
        data: { status, position: (last._max.position ?? -1) + 1},
    })
    revalidatePath("/dashboard")
}

async function requireUserId() {
    const session = await auth();
    if (!session?.user?.id) throw new Error("Unauthorized")
        return session.user.id;
}

export async function createApplication(formData: FormData){
    const userId = await requireUserId();

    const company = String(formData.get("company") ?? "").trim();
    const role = String(formData.get("role") ?? "").trim();
    if (!company || !role) return

    const link = String(formData.get("link") ?? "").trim();
    const notes = String(formData.get("notes") ?? "").trim();
    const deadlineRaw = String(formData.get("deadline") ?? "");

    const last = await prisma.application.aggregate({
        where: { userId, status: "APPLIED" },
        _max: { position: true },
    })

    await prisma.application.create({
        data: {
            userId,
            company,
            role,
            link: link || null,
            notes: notes || null,
            deadline: deadlineRaw ? new Date(deadlineRaw) : null,
            position: (last._max.position ?? -1) + 1,
        },
    })
    revalidatePath("/dashboard")
}

export async function updateStatus(id: string, formData: FormData){
    const userId = await requireUserId();
    const status = String(formData.get("status")) as Status;
    if (!STATUSES.includes(status)) return

    //update with userId in the filter means you can only touch your own rows
    await prisma.application.updateMany({
        where: { id, userId },
        data: { status },
    })

    revalidatePath("/dashboard")
}
export async function deleteApplication(id: string){
    const userId = await requireUserId();
    await prisma.application.deleteMany({
        where: { id, userId },
    })
    revalidatePath("/dashboard")
}   

// To perfom update changes to the applications

export async function updateApplication(id: string, formData: FormData) {
    const userId = await requireUserId()

    const company = String(formData.get("company") ?? "").trim()
    const role = String(formData.get("role") ?? "").trim()
    if (!company || !role) return

    const link = String(formData.get("link") ?? "").trim()
    const notes = String(formData.get("notes") ?? "").trim()
    const deadlineRaw = String(formData.get("deadline") ?? "")

    await prisma.application.updateMany({
        where: { id, userId }, //only your own records you can edit
        data: {
            company,
            role,
            link: link || null,
            notes: notes || null,
            deadline: deadlineRaw ? new Date(deadlineRaw) : null,
        },

    })

    revalidatePath("/dashboard")
}