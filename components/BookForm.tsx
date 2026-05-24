"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { booksAPI, getErrorMessage } from "@/lib/api";
import { toast } from "sonner";
import { Book } from "@/types";

interface BookFormData {
  title: string;
  author: string;
  isbn: string;
  category: string;
  price: number;
  published_date: string;
  description: string;
  cover_image: string;
  stock: number;
}

interface BookFormProps {
  isEditing?: boolean;
}

export default function BookForm({ isEditing = false }: BookFormProps) {
  const router = useRouter();
  const params = useParams();
  const bookId = isEditing ? params.id : null;
  const [loading, setLoading] = useState(isEditing);
  const [submitting, setSubmitting] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<BookFormData>();

  useEffect(() => {
    if (isEditing && bookId) {
      fetchBook();
    }
  }, [isEditing, bookId]);

  const fetchBook = async () => {
    try {
      const response = await booksAPI.getBook(bookId as string);
      const book = response.data;
      reset({
        title: book.title,
        author: book.author,
        isbn: book.isbn,
        category: book.category,
        price: book.price,
        published_date: book.published_date,
        description: book.description,
        cover_image: book.cover_image,
        stock: book.stock,
      });
    } catch (error) {
      toast.error("Failed to load book");
      router.push("/books");
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data: BookFormData) => {
    try {
      setSubmitting(true);
      if (isEditing && bookId) {
        await booksAPI.updateBook(bookId as string, data);
        toast.success("Book updated successfully");
      } else {
        await booksAPI.createBook(data);
        toast.success("Book created successfully");
      }
      router.push("/books");
    } catch (error: any) {
      const message = getErrorMessage(error);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-slate-600 dark:text-slate-400">Loading...</div>
      </div>
    );
  }

  return (
    <div className="pt-20 pb-8 px-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">
          {isEditing ? "Edit Book" : "Add New Book"}
        </h1>

        <div className="bg-white dark:bg-slate-800 rounded-lg shadow border border-slate-200 dark:border-slate-700 p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  {...register("title", { required: "Title is required" })}
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  placeholder="Book title"
                />
                {errors.title && (
                  <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Author
                </label>
                <input
                  type="text"
                  {...register("author", { required: "Author is required" })}
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  placeholder="Author name"
                />
                {errors.author && (
                  <p className="text-red-500 text-sm mt-1">{errors.author.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  ISBN
                </label>
                <input
                  type="text"
                  {...register("isbn", { required: "ISBN is required" })}
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  placeholder="ISBN"
                />
                {errors.isbn && (
                  <p className="text-red-500 text-sm mt-1">{errors.isbn.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Category
                </label>
                <input
                  type="text"
                  {...register("category", { required: "Category is required" })}
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  placeholder="Fiction, Non-fiction, etc."
                />
                {errors.category && (
                  <p className="text-red-500 text-sm mt-1">{errors.category.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Price
                </label>
                <input
                  type="number"
                  step="0.01"
                  {...register("price", { required: "Price is required", valueAsNumber: true })}
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  placeholder="0.00"
                />
                {errors.price && (
                  <p className="text-red-500 text-sm mt-1">{errors.price.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Published Date
                </label>
                <input
                  type="date"
                  {...register("published_date", { required: "Published date is required" })}
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                />
                {errors.published_date && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.published_date.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Stock Quantity
                </label>
                <input
                  type="number"
                  {...register("stock", { required: "Stock is required", valueAsNumber: true })}
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  placeholder="0"
                />
                {errors.stock && (
                  <p className="text-red-500 text-sm mt-1">{errors.stock.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Cover Image URL
                </label>
                <input
                  type="url"
                  {...register("cover_image", { required: "Cover image URL is required" })}
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  placeholder="https://..."
                />
                {errors.cover_image && (
                  <p className="text-red-500 text-sm mt-1">{errors.cover_image.message}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Description
              </label>
              <textarea
                {...register("description", { required: "Description is required" })}
                className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                rows={4}
                placeholder="Book description..."
              />
              {errors.description && (
                <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>
              )}
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium rounded-lg transition"
              >
                {submitting ? "Saving..." : isEditing ? "Update Book" : "Create Book"}
              </button>
              <button
                type="button"
                onClick={() => router.push("/books")}
                className="flex-1 py-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-900 dark:text-white font-medium rounded-lg transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
