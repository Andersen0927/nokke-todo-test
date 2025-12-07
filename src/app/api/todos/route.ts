import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Todo from '@/lib/models/Todo';

// GET /api/todos - 全ToDo取得
export async function GET() {
  try {
    await dbConnect();
    const todos = await Todo.find({}).sort({ createdAt: -1 });
    return NextResponse.json(todos);
  } catch (error) {
    console.error('GET /api/todos error:', error);
    return NextResponse.json(
      { error: 'ToDoの取得に失敗しました' },
      { status: 500 }
    );
  }
}

// POST /api/todos - ToDo作成
export async function POST(request: NextRequest) {
  try {
    await dbConnect();
    const body = await request.json();

    if (!body.title || body.title.trim() === '') {
      return NextResponse.json(
        { error: 'タイトルは必須です' },
        { status: 400 }
      );
    }

    const todo = await Todo.create({
      title: body.title.trim(),
      priority: body.priority || 'medium',
      dueDate: body.dueDate || null,
    });

    return NextResponse.json(todo, { status: 201 });
  } catch (error) {
    console.error('POST /api/todos error:', error);
    return NextResponse.json(
      { error: 'ToDoの作成に失敗しました' },
      { status: 500 }
    );
  }
}
