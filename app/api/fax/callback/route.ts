import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { v4 as uuidv4 } from 'uuid';

export async function GET(req: NextRequest) {
  return new NextResponse('Internal Server Error', { status: 500 });
}

export async function POST(request: Request) {
  try {
    // SignalWire sends cXML callbacks as application/x-www-form-urlencoded
    const formData = await request.formData();
    const payload = Object.fromEntries(formData.entries());

    const {
      FaxSid,
      From,
      To,
      FaxStatus,
      NumPages,
      MediaUrl, // Direct URL to the received PDF
      ErrorCode,
      ErrorMessage,
    } = payload;

    console.log('Inbound Fax Received:', {
      FaxSid,
      From,
      To,
      FaxStatus,
      NumPages,
      MediaUrl,
    });

    // Optional: Download the PDF if FaxStatus === 'received'
    if (FaxStatus === 'received' && typeof MediaUrl === 'string') {
        const faxId = uuidv4();

        const pdfResponse = await fetch(MediaUrl);
        const pdfBuffer = Buffer.from(await pdfResponse.arrayBuffer());

        const attachments = [];

        attachments.push({
            filename: `fax-${faxId}.pdf`, // Name the file as it will appear in the email
            content: pdfBuffer,
            contentType: 'application/pdf',
        });

        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT) || 587,
            secure: Number(process.env.SMTP_PORT) === 465, // true for port 465, false for 587
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });

        await transporter.sendMail({
            from: `"Blazed Telecom Fax Service" <fax@blazed.tel>`,
            to: process.env.NOTIFICATION_EMAIL,
            subject: `New Fax Received from ${From}`,
            text: `You have received a new fax from ${From} to ${To}. Fax SID: ${FaxSid}. Number of pages: ${NumPages}.`,
            html: `<p>You have received a new fax from <strong>${From}</strong> to <strong>${To}</strong>.</p><p>Fax SID: ${FaxSid}</p><p>Number of pages: ${NumPages}</p>`,
            attachments,
        });
    }

    // SignalWire expects a valid XML <Response> back
    return new NextResponse('<?xml version="1.0" encoding="UTF-8"?><Response/>', {
      status: 200,
      headers: {
        'Content-Type': 'text/xml',
      },
    });
  } catch (error) {
    console.error('Error handling SignalWire fax webhook:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}