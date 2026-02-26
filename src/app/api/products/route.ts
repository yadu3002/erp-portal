import { NextRequest, NextResponse } from 'next/server';
// import { prisma } from '@/lib/prisma';

// GET /api/products - List all products
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get('q') || '';

    // TODO: Replace with actual Prisma query
    // const products = await prisma.product.findMany({
    //   where: query
    //     ? {
    //         OR: [
    //           { name: { contains: query, mode: 'insensitive' } },
    //           { type: { contains: query, mode: 'insensitive' } },
    //           { size: { contains: query, mode: 'insensitive' } },
    //         ],
    //       }
    //     : {},
    //   orderBy: { name: 'asc' },
    // });

    return NextResponse.json({
      success: true,
      data: [],
      message: 'Products API - Ready for database integration',
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}

// POST /api/products - Create new product
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    // TODO: Replace with actual Prisma create
    // const product = await prisma.product.create({
    //   data: { ...body },
    // });

    return NextResponse.json({
      success: true,
      data: { id: 'P-TEMP', ...body },
      message: 'Product created successfully',
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create product' },
      { status: 500 }
    );
  }
}
