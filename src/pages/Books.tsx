import { useEffect, useState, useContext } from "react";
import API from "../api/axios";
import { AuthContext } from "../auth/AuthContext";
import type { Book } from "../types/types";

const validateForm = (data: Omit<Book, "id">) => {
  if (!data.title.trim()) return "Title is required";
  if (!data.author.trim()) return "Author is required";
  if (!data.content.trim()) return "Content is required";
  return null;
};

export default function Books() {
  const auth = useContext(AuthContext);

  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState<Omit<Book, "id">>({
    title: "",
    author: "",
    content: "",
  });

  // =============================
  // Fetch Books
  // =============================

const fetchBooks = async () => {
  try {
    setLoading(true);
    setError(null);

    const res = await API.get("/books");

    console.log("FULL RESPONSE:", res);
    console.log("DATA:", res.data);
    console.log("IS ARRAY:", Array.isArray(res.data));

    setBooks(res.data); // temporarily remove validation
  } catch (err: any) {
    console.error(err);
    setError(err?.response?.data?.error || err.message);
    setBooks([]);
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  console.log("Hei there")
  fetchBooks();
}, []);

  // =============================
  // Create
  // =============================

  const handleCreate = async () => {
    const validationError = validateForm(formData);
    if (validationError) {
      alert(validationError);
      return;
    }

    try {
      setSubmitting(true);

      const res = await API.post<Book>("/books", formData);

      if (!res.data.id) throw new Error("Invalid book returned");

      setBooks((prev) => [...prev, res.data]);
      closeModal();
    } catch (err: any) {
      alert(err?.response?.data?.error || "Failed to create book");
    } finally {
      setSubmitting(false);
    }
  };

  // =============================
  // Edit
  // =============================

  const handleEdit = async () => {
    if (!editingBook) return;

    const validationError = validateForm(formData);
    if (validationError) {
      alert(validationError);
      return;
    }

    try {
      setSubmitting(true);

      const res = await API.put<Book>(
        `/books/${editingBook.id}`,
        formData
      );

      setBooks((prev) =>
        prev.map((b) =>
          b.id === editingBook.id ? res.data : b
        )
      );

      closeModal();
    } catch (err: any) {
      alert(err?.response?.data?.error || "Failed to update book");
    } finally {
      setSubmitting(false);
    }
  };

  // =============================
  // Delete
  // =============================

  const deleteBook = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this book?"
    );
    if (!confirmed) return;

    try {
      await API.delete(`/books/${id}`);
      setBooks((prev) => prev.filter((b) => b.id !== id));
    } catch (err: any) {
      alert(err?.response?.data?.error || "Failed to delete book");
    }
  };

  // =============================
  // Modal Controls
  // =============================

  const openCreateModal = () => {
    setEditingBook(null);
    setFormData({ title: "", author: "", content: "" });
    setIsOpen(true);
  };

  const openEditModal = (book: Book) => {
    setEditingBook(book);
    setFormData({
      title: book.title,
      author: book.author,
      content: book.content,
    });
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setEditingBook(null);
  };

  // =============================
  // UI States
  // =============================

  if (loading) {
    return <p className="text-center mt-10">Loading books...</p>;
  }

  if (error) {
    return (
      <div className="text-center mt-10">
        <p className="text-red-500">{error}</p>
        <button
          onClick={fetchBooks}
          className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded"
        >
          Retry
        </button>
      </div>
    );
  }

  // =============================
  // Main Render
  // =============================

  return (
    <div className="max-w-6xl mx-auto py-10">
      <h2 className="text-4xl font-bold text-indigo-600 mb-8">
        Books Collection
      </h2>

      {auth?.role === "admin" && (
        <button
          onClick={openCreateModal}
          className="mb-6 bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition"
        >
          + Create Book
        </button>
      )}

      {books.length === 0 ? (
        <p className="text-gray-500 text-center mt-10">
          No books available.
        </p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {books.map((book) => (
            <div
              key={book.id}
              className="bg-white shadow-md rounded-xl p-6 hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold mb-2">
                {book.title}
              </h3>

              <p className="text-gray-500 mb-3">
                Author: {book.author}
              </p>

              <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                {book.content}
              </p>

              {auth?.role === "admin" && (
                <div className="flex gap-3">
                  <button
                    onClick={() => openEditModal(book)}
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteBook(book.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Modal stays same as before */}



      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white rounded-xl p-8 w-full max-w-md shadow-xl">
            <h3 className="text-2xl font-bold mb-4">
              {editingBook ? "Edit Book" : "Create Book"}
            </h3>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="w-full border px-4 py-2 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
              />

              <input
                type="text"
                placeholder="Author"
                value={formData.author}
                onChange={(e) =>
                  setFormData({ ...formData, author: e.target.value })
                }
                className="w-full border px-4 py-2 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
              />

              <textarea
                rows={4}
                placeholder="Content"
                value={formData.content}
                onChange={(e) =>
                  setFormData({ ...formData, content: e.target.value })
                }
                className="w-full border px-4 py-2 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
              />

              <div className="flex justify-end gap-3">
                <button
                  disabled={submitting}
                  onClick={closeModal}
                  className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
                >
                  Cancel
                </button>

                <button
                  disabled={submitting}
                  onClick={
                    editingBook ? handleEdit : handleCreate
                  }
                  className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition disabled:opacity-50"
                >
                  {submitting
                    ? "Processing..."
                    : editingBook
                    ? "Update"
                    : "Create"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}