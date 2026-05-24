"use client";

import { useAuthStore } from "@/lib/store";
import { BookOpen } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);

  return (
    <div className="pt-20 pb-8 px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">
          Welcome, {user?.name}!
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-4">
              <BookOpen className="w-8 h-8 text-blue-600" />
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Manage Books
                </p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                  Library
                </p>
              </div>
            </div>
            <Link
              href="/books"
              className="mt-4 inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              View Books
            </Link>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-4">
              <BookOpen className="w-8 h-8 text-green-600" />
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Add New Book
                </p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                  Create
                </p>
              </div>
            </div>
            <Link
              href="/books/new"
              className="mt-4 inline-block px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              Add Book
            </Link>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6 border border-slate-200 dark:border-slate-700">
            <div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Your Role
              </p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white capitalize">
                {user?.role}
              </p>
            </div>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
              {user?.role === "admin"
                ? "You have full access to all features"
                : "You can view and manage books"}
            </p>
          </div>
        </div>

        <div className="mt-12 bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 border border-blue-200 dark:border-blue-800">
          <h2 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
            Quick Start
          </h2>
          <p className="text-blue-800 dark:text-blue-200 mb-4">
            Get started by exploring the book library or adding new books to the system.
          </p>
          <div className="flex gap-3">
            <Link
              href="/books"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Browse Books
            </Link>
            <Link
              href="/books/new"
              className="px-4 py-2 bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 rounded-lg hover:bg-blue-50 dark:hover:bg-slate-700 transition"
            >
              Add Your First Book
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
