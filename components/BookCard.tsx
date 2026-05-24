"use client";

import Link from "next/link";
import { Trash2, Edit2 } from "lucide-react";
import { Book } from "@/types";

interface BookCardProps {
  book: Book;
  onDelete: (id: string) => void;
  isDeleting: boolean;
}

export default function BookCard({
  book,
  onDelete,
  isDeleting,
}: BookCardProps) {
  const bookId = book._id || book.id;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-lg transition">
      {book.cover_image && (
        <div className="aspect-square overflow-hidden bg-slate-100 dark:bg-slate-700">
          <img
            src={book.cover_image}
            alt={book.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="p-4">
        <h3 className="font-bold text-slate-900 dark:text-white line-clamp-2">
          {book.title}
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          by {book.author}
        </p>

        <div className="mt-2 flex items-center justify-between">
          <div>
            <p className="text-lg font-semibold text-slate-900 dark:text-white">
              ${book.price.toFixed(2)}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Stock: {book.stock}
            </p>
          </div>
          <span className="bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium px-2 py-1 rounded">
            {book.category}
          </span>
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 line-clamp-2">
          {book.description}
        </p>

        <div className="mt-4 flex gap-2">
          <Link
            href={`/books/${bookId}`}
            className="flex-1 px-3 py-2 text-sm font-medium text-center bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 rounded hover:bg-blue-200 dark:hover:bg-blue-800 transition"
          >
            View
          </Link>
          <Link
            href={`/books/${bookId}/edit`}
            className="px-3 py-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition"
          >
            <Edit2 className="w-4 h-4" />
          </Link>
          <button
            onClick={() => bookId && onDelete(bookId)}
            disabled={isDeleting}
            className="px-3 py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded disabled:opacity-50 transition"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
