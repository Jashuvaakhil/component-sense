import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const FEEDBACK_FILE = path.join(DATA_DIR, 'feedback.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
}

export async function GET() {
    try {
        if (!fs.existsSync(FEEDBACK_FILE)) {
            return NextResponse.json({ feedback: [] });
        }
        const fileContent = fs.readFileSync(FEEDBACK_FILE, 'utf-8');
        const feedback = JSON.parse(fileContent);
        return NextResponse.json({ feedback });
    } catch (error) {
        return NextResponse.json({ feedback: [] });
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json(); // We'll assume the frontend sends JSON now for simplicity

        // In a real app with file uploads, handling is complex.
        // For this mock, we'll store the "image" as a mock URL or base64 if it was sent,
        // but our frontend Mock currently doesn't actually send files (it just simulated it).
        // let's update this to accept what our frontend sends.

        // Wait, looking at FeedbackModal, it sends a log but simulates the delay.
        // We need to update FeedbackModal to actually call this API.
        // But first, let's setup the storage for whatever data comes in.

        const newFeedback = {
            id: Date.now().toString(),
            text: body.text || "",
            timestamp: new Date().toISOString(),
            // Mocking images for now since handling multipart/form-data with file writes in Next.js 
            // is verbose for a quick demo. We'll simulate it.
            images: body.images || [],
        };

        let feedbackList = [];
        if (fs.existsSync(FEEDBACK_FILE)) {
            const fileContent = fs.readFileSync(FEEDBACK_FILE, 'utf-8');
            try {
                feedbackList = JSON.parse(fileContent);
            } catch (e) {
                feedbackList = [];
            }
        }

        feedbackList.unshift(newFeedback); // Add to top
        fs.writeFileSync(FEEDBACK_FILE, JSON.stringify(feedbackList, null, 2));

        return NextResponse.json({ success: true, message: "Feedback saved" });

    } catch (error) {
        console.error('Error processing feedback:', error);
        return NextResponse.json(
            { error: 'Failed to process feedback' },
            { status: 500 }
        );
    }
}
