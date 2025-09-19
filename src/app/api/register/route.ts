import { hash } from 'bcryptjs';
import { NextResponse } from 'next/server';
import { CreateUserSchema } from '@/schemas';
import { ZodError } from 'zod';
import { users } from '@/lib/db/schema';
import { db } from '@/lib/db/drizzle';

type NewUser = typeof users.$inferInsert;
const insertUser = async (user: NewUser) => {
  const result = await db.insert(users).values(user).returning();
  return result[0];
};

export async function POST(req: Request) {
  try {
    const { full_name, email, password, role } = CreateUserSchema.parse(
      await req.json()
    );

    const hashed_password = await hash(password, 12);

    const user = await insertUser({
      full_name,
      email: email.toLowerCase(),
      password: hashed_password,
      role: role || "manager",
    });

    return NextResponse.json({
      user: {
        name: user.full_name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error: unknown) {
    console.log(error);
    if (error instanceof ZodError) {
      return NextResponse.json(
        {
          status: 'error',
          message: 'Validation failed',
          errors: error.issues,
        },
        { status: 400 }
      );
    }

    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      (error as { code: unknown }).code === '23505'
    ) {
      return NextResponse.json(
        {
          status: 'fail',
          message: 'user with that email already exists',
        },
        { status: 409 }
      );
    }

    return NextResponse.json(
      {
        status: 'error',
        message: error instanceof Error ? error.message : 'Internal Server Error',
      },
      { status: 500 }
    );
  }
}
