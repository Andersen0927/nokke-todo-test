# ToDoリストアプリ - プロジェクトガイド

## プロジェクト概要
期限設定と優先度機能を持つToDoリストアプリケーション

## 技術スタック

### フロントエンド
- **フレームワーク**: Next.js 14 (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS

### バックエンド
- **ランタイム**: Node.js
- **API**: Next.js API Routes (RESTful API)
- **言語**: TypeScript

### データベース
- **DB**: MongoDB
- **ODM**: Mongoose

### テスト
- **テストフレームワーク**: Jest
- **APIテスト**: supertest
- **コンポーネントテスト**: React Testing Library

## 機能要件

### 基本機能
- [ ] ToDoの追加
- [ ] ToDoの削除
- [ ] 完了/未完了の切り替え

### 追加機能
- [ ] 期限設定（日付選択）
- [ ] 優先度設定（高・中・低）

## データモデル

### Todo
```typescript
interface Todo {
  _id: string;
  title: string;           // タスク名
  completed: boolean;      // 完了状態
  priority: 'high' | 'medium' | 'low';  // 優先度
  dueDate: Date | null;    // 期限
  createdAt: Date;         // 作成日時
  updatedAt: Date;         // 更新日時
}
```

## API設計

### エンドポイント
| メソッド | パス | 説明 |
|---------|------|------|
| GET | /api/todos | 全ToDo取得 |
| POST | /api/todos | ToDo作成 |
| PATCH | /api/todos/:id | ToDo更新 |
| DELETE | /api/todos/:id | ToDo削除 |

## ディレクトリ構成

```
src/
├── app/
│   ├── api/
│   │   └── todos/
│   │       ├── route.ts          # GET, POST
│   │       └── [id]/
│   │           └── route.ts      # PATCH, DELETE
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── TodoList.tsx
│   ├── TodoItem.tsx
│   ├── TodoForm.tsx
│   └── PriorityBadge.tsx
├── lib/
│   ├── mongodb.ts                # DB接続
│   └── models/
│       └── Todo.ts               # Mongooseモデル
├── types/
│   └── todo.ts                   # 型定義
└── __tests__/
    ├── api/
    │   └── todos.test.ts         # APIテスト
    └── components/
        └── TodoItem.test.tsx     # コンポーネントテスト
```

## コーディング規約

### 命名規則
- コンポーネント: PascalCase (例: `TodoItem.tsx`)
- 関数・変数: camelCase (例: `handleSubmit`)
- 型・インターフェース: PascalCase (例: `Todo`)
- 定数: UPPER_SNAKE_CASE (例: `API_BASE_URL`)

### コード品質
- 全ての関数に適切な型定義を付ける
- エラーハンドリングを適切に行う
- コンポーネントは単一責任の原則に従う

## 環境変数

```env
MONGODB_URI=mongodb://localhost:27017/todo-app
```

## コマンド

```bash
# 開発サーバー起動
npm run dev

# テスト実行
npm test

# テスト（ウォッチモード）
npm run test:watch

# ビルド
npm run build
```

## 開発の進め方

1. プロジェクト初期化・依存関係インストール
2. MongoDB接続設定
3. Todoモデル作成
4. API Routes実装
5. フロントエンドコンポーネント実装
6. テスト作成
7. スタイリング調整
