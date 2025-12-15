import Note from "@/Model/Note";
import DBConnect from "@/app/lib/db";
import { NextResponse } from "next/server";

export async function DELETE(request, { params }) {
    try {
        const { id } = await params;
        await DBConnect();
        
        const note = await Note.findByIdAndDelete(id);
        if (!note) {
            return NextResponse.json({
                message: "Note not found",
                success: false
            }, { status: 404 });
        }

        return NextResponse.json({
            message: "Note deleted successfully",
            success: true
        }, { status: 200 });
    } catch (error) {
        console.log("Delete error:", error);
        return NextResponse.json({
            message: "Failed to delete note",
            success: false,
            error: error.message
        }, { status: 500 });
    }
}

export async function PUT(request, { params }) {
    try {
        const { id } = await params;
        const body = await request.json();
        await DBConnect();
        
        const updatedNote = await Note.findByIdAndUpdate(
            id,
            { 
                title: body.title, 
                content: body.content, 
                updatedAt: new Date() 
            },
            { new: true, runValidators: true }
        );
        
        if (!updatedNote) {
            return NextResponse.json({
                message: "Note not found",
                success: false
            }, { status: 404 });
        }

        return NextResponse.json({
            message: "Note updated successfully",
            note: JSON.parse(JSON.stringify(updatedNote)),
            success: true
        }, { status: 200 });
    } catch (error) {
        console.log("Update error:", error);
        return NextResponse.json({
            message: "Failed to update note",
            success: false,
            error: error.message
        }, { status: 500 });
    }
}