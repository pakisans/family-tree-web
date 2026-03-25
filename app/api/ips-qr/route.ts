import { NextRequest, NextResponse } from 'next/server';
import QRCode from 'qrcode';

const RAW_ACCOUNT = process.env.IPS_ACCOUNT ?? '340-0000032537699-67';
const RAW_RECIPIENT = process.env.IPS_RECIPIENT ?? 'Nemanja Nakomčić';
const PAYMENT_CODE = '189';
const DESCRIPTION = 'Donacija';

function normalizeAccount(account: string) {
  return account.replace(/\D/g, '');
}

function normalizeText(value: string) {
  return value.replace(/\s+/g, ' ').trim();
}

export async function GET(req: NextRequest) {
  try {
    const raw = req.nextUrl.searchParams.get('amount');
    const amount = Number(raw);

    if (!raw || Number.isNaN(amount) || amount < 1 || amount > 1_000_000) {
      return NextResponse.json({ error: 'Invalid amount' }, { status: 400 });
    }

    const account = normalizeAccount(RAW_ACCOUNT);
    const recipient = normalizeText(RAW_RECIPIENT);
    const description = normalizeText(DESCRIPTION).slice(0, 35);

    if (!/^\d{18}$/.test(account)) {
      return NextResponse.json(
        {
          error: 'Invalid IPS account format. Account must contain 18 digits.',
        },
        { status: 500 },
      );
    }

    const formattedAmount = `RSD${amount.toFixed(2).replace('.', ',')}`;

    const payload = [
      'K:PR',
      'V:01',
      'C:1',
      `R:${account}`,
      `N:${recipient}`,
      `I:${formattedAmount}`,
      `SF:${PAYMENT_CODE}`,
      `S:${description}`,
    ].join('|');

    const dataUrl = await QRCode.toDataURL(payload, {
      errorCorrectionLevel: 'M',
      margin: 2,
      width: 400,
      color: {
        dark: '#000000',
        light: '#ffffff',
      },
    });

    return NextResponse.json({
      qr: dataUrl,
      account,
      payload,
    });
  } catch (error) {
    console.error('IPS QR route error:', error);

    return NextResponse.json(
      { error: 'Failed to generate IPS QR code' },
      { status: 500 },
    );
  }
}
