"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { booksAPI } from "@/lib/api";
import { Book } from "@/types";
import { toast } from "sonner";
import Link from "next/link";
import { ArrowLeft, Edit2, Trash2 } from "lucide-react";

export default function BookDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const bookId = params.id as string;
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchBook();
  }, [bookId]);

  const fetchBook = async () => {
    try {
      const response = await booksAPI.getBook(bookId);
      setBook(response.data);
    } catch (error) {
      toast.error("Failed to load book");
      router.push("/books");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this book?")) return;

    try {
      setDeleting(true);
      await booksAPI.deleteBook(bookId);
      toast.success("Book deleted successfully");
      router.push("/books");
    } catch (error) {
      toast.error("Failed to delete book");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="pt-20 pb-8 px-8 flex justify-center items-center h-64">
        <div className="text-slate-600 dark:text-slate-400">Loading...</div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="pt-20 pb-8 px-8 text-center">
        <p className="text-slate-600 dark:text-slate-400 mb-4">Book not found</p>
        <Link href="/books" className="text-blue-600 hover:underline">
          Back to Books
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-20 pb-8 px-8">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Book Image */}
          <div className="md:col-span-1">
            {book.cover_image && (
              <img
                src={book.cover_image}
                alt={book.title}
                className="w-full rounded-lg shadow-lg"
              />
            )}
          </div>

          {/* Book Details */}
          <div className="md:col-span-2">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              {book.title}
            </h1>

            <p className="text-lg text-slate-600 dark:text-slate-400 mb-4">
              by {book.author}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">ISBN</p>
                <p className="font-medium text-slate-900 dark:text-white">
                  {book.isbn}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Category
                </p>
                <p className="font-medium text-slate-900 dark:text-white">
                  {book.category}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Published Date
                </p>
                <p className="font-medium text-slate-900 dark:text-white">
                  {book.published_date}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Stock
                </p>
                <p className="font-medium text-slate-900 dark:text-white">
                  {book.stock} units
                </p>
              </div>
            </div>

            <div className="mb-6">
              <p className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                ${book.price.toFixed(2)}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400">Price</p>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                Description
              </h3>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                {book.description}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Link
                href={`/books/${bookId}/edit`}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                <Edit2 className="w-4 h-4" />
                Edit
              </Link>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-red-400 transition"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
