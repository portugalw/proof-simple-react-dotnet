"use client";

import { useState } from "react";
import { uploadDex } from "./../services/api";
import { Card } from "./../components/Card";
import { Button } from "./../components/Button";

export default function UploadDexPage() {
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");

  const handleUpload = async () => {
    if (!file) return;

    try {
      await uploadDex(file);
      setMessage("DEX file uploaded successfully");
    } catch {
      setMessage("Error uploading DEX file");
    }
  };

  return (
    <div className="centered">
      <Card>
        <h1>Upload DEX File</h1>

        <input
          type="file"
          accept=".txt"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />

        <Button onClick={handleUpload}>Upload</Button>

        {message && <div className="success">{message}</div>}
      </Card>
    </div>
  );
}
