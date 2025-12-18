import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }
  
    

    // Call the CIS API at https://cis.kku.ac.th/ with provided API key
    const cisResponse = await fetch('https://cis.kku.ac.th/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer 950cddab6eaae50d3726427ca1167da6c75bf522fdf9d9debe371caf4c9a406c',
      },
      body: JSON.stringify({ email, password }),
    });

    if (!cisResponse.ok) {
      return NextResponse.json(
        { error: 'Authentication failed' },
        { status: cisResponse.status }
      );
    }

    const cisData = await cisResponse.json();

    // Return the response from CIS API to the client
    return NextResponse.json(cisData, { status: 200 });
  } catch (error) {
    console.error('Error in auth route:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

