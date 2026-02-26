import { NextRequest, NextResponse } from 'next/server';
// import { prisma } from '@/lib/prisma';

// GET /api/expenses - List all expenses
export async function GET(request: NextRequest) {
  try {
    // TODO: Replace with actual Prisma query
    // const expenses = await prisma.expense.findMany({
    //   include: { user: true },
    //   orderBy: { createdAt: 'desc' },
    // });

    return NextResponse.json({
      success: true,
      data: [],
      message: 'Expenses API - Ready for database integration',
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch expenses' },
      { status: 500 }
    );
  }
}

// POST /api/expenses - Create new expense
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    // TODO: Replace with actual Prisma create
    // const expense = await prisma.expense.create({
    //   data: { ...body },
    //   include: { user: true },
    // });

    return NextResponse.json({
      success: true,
      data: { id: 'E-TEMP', ...body },
      message: 'Expense created successfully',
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create expense' },
      { status: 500 }
    );
  }
}
