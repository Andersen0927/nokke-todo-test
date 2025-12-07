import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Todo from '@/lib/models/Todo';
import mongoose from 'mongoose';

type RouteContext = {
  params: Promise<{ id: string }>;
};

// PATCH /api/todos/:id - ToDo更新
export async function PATCH(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: '無効なIDです' },
        { status: 400 }
      );
    }

    await dbConnect();
    const body = await request.json();

    const updateData: Record<string, unknown> = {};
    if (body.title !== undefined) updateData.title = body.title.trim();
    if (body.completed !== undefined) updateData.completed = body.completed;
    if (body.priority !== undefined) updateData.priority = body.priority;
    if (body.dueDate !== undefined) updateData.dueDate = body.dueDate;

    const todo = await Todo.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!todo) {
      return NextResponse.json(
        { error: 'ToDoが見つかりません' },
        { status: 404 }
      );
    }

    return NextResponse.json(todo);
  } catch (error) {
    console.error('PATCH /api/todos/:id error:', error);
    return NextResponse.json(
      { error: 'ToDoの更新に失敗しました' },
      { status: 500 }
    );
  }
}

// DELETE /api/todos/:id - ToDo削除
export async function DELETE(
  _request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: '無効なIDです' },
        { status: 400 }
      );
    }

    await dbConnect();
    const todo = await Todo.findByIdAndDelete(id);

    if (!todo) {
      return NextResponse.json(
        { error: 'ToDoが見つかりません' },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: '削除しました' });
  } catch (error) {
    console.error('DELETE /api/todos/:id error:', error);
    return NextResponse.json(
      { error: 'ToDoの削除に失敗しました' },
      { status: 500 }
    );
  }
}
