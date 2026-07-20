"use client";

import { useState } from "react";
import Navbar from "../../components/Navbar";
import AuthGuard from "../../components/AuthGuard";
import { apiPostForm } from "../../lib/api";
import { UploadCloud } from "lucide-react";

export default function DocumentsPage() {
  return (
    <AuthGuard>
      <DocumentsContent />
    </AuthGuard>
  );
}

function DocumentsContent() {
  const [name, setName] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;
    setError("");
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("imgUrl", file);
      await apiPostForm("/api/v1/docs/upload", formData);
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-lg px-6 py-16">
        <h1 className="text-2xl font-bold text-foreground">Document Upload</h1>
        <p className="mt-1 text-sm text-muted">Upload supporting documents (e.g. audit reports, KYC files).</p>

        <div className="mt-8 rounded-2xl border border-surface-border bg-surface p-8 shadow-[0_25px_50px_-20px_rgba(47,111,237,0.3)]">
          {success ? (
            <div className="py-8 text-center">
              <p className="font-medium text-foreground">Document uploaded.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="rounded-md border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                  {error}
                </div>
              )}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Document Name</label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="audit"
                  className="w-full rounded-md border border-surface-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-brand-blue focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">File</label>
                <label className="flex cursor-pointer flex-col items-center gap-2 rounded-md border border-dashed border-surface-border bg-background px-4 py-8 text-sm text-muted transition hover:border-brand-blue">
                  <UploadCloud size={24} />
                  {file ? file.name : "Click to choose a file"}
                  <input
                    type="file"
                    required
                    className="hidden"
                    onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                  />
                </label>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-md bg-brand-blue py-2.5 text-sm font-medium text-white transition hover:bg-brand-blue-hover disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Uploading..." : "Upload Document"}
              </button>
            </form>
          )}
        </div>
      </main>
    </>
  );
}