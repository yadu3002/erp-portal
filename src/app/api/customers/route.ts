import { NextRequest, NextResponse } from 'next/server';
// import { prisma } from '@/lib/prisma';

// GET /api/customers - List all customers
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get('q') || '';

    // TODO: Replace with actual Prisma query
    // const customers = await prisma.customer.findMany({
    //   where: query
    //     ? { name: { contains: query, mode: 'insensitive' } }
    //     : {},
    //   orderBy: { name: 'asc' },
    // });

    return NextResponse.json({
      success: true,
      data: [],
      message: 'Customers API - Ready for database integration',
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch customers' },
      { status: 500 }
    );
  }
}

// POST /api/customers - Create new customer
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    // TODO: Replace with actual Prisma create
    // const customer = await prisma.customer.create({
    //   data: { ...body },
    // });

    return NextResponse.json({
      success: true,
      data: { id: 'C-TEMP', ...body },
      message: 'Customer created successfully',
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create customer' },
      { status: 500 }
    );
  }
}
