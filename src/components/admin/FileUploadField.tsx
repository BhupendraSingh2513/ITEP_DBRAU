"use client";

import React, { useRef, useState } from "react";
import { Loader2, Upload } from "lucide-react";
import { useAdminToast } from "./AdminToast";

interface FileUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  accept: string;
  placeholder?: string;
  required?: boolean;
}

export function FileUploadField({
  label,
  value,
  onChange,
  accept,
  placeholder = "Paste URL or upload file...",
  required = false,
}: FileUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const { notify } = useAdminToast();

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        notify(data.error || "Upload failed", "error");
      } else {
        onChange(data.url);
        notify("File uploaded successfully");
      }
    } catch {
      notify("Network error during upload", "error");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div>
      <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
        {label} {required && "*"}
      </label>
      <div className="flex gap-2">
        <input
          type="text"
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 px-3.5 py-2 rounded-xl border border-navy/15 text-sm focus:border-[#C59B27] focus:outline-none"
        />
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleFileSelect}
          className="hidden"
        />
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-navy-50 hover:bg-[#0B1F3A] hover:text-white text-[#0B1F3A] border border-navy/15 text-xs font-bold shrink-0 transition-colors disabled:opacity-60"
        >
          {uploading ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Upload className="w-3.5 h-3.5" />
          )}
          <span>{uploading ? "Uploading..." : "Upload"}</span>
        </button>
      </div>
    </div>
  );
}
