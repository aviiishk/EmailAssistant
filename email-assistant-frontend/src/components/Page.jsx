import React, { useState } from "react";
import axios from "axios";
import {
  CircularProgress,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  IconButton,
  Tooltip,
  Snackbar,
  Alert,
} from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import FileDownloadIcon from "@mui/icons-material/FileDownload";

// Smart, responsive email-reply UI
export default function SmartEmailUI() {
  const [emailContent, setEmailContent] = useState("");
  const [tone, setTone] = useState("PROFESSIONAL");
  const [generatedEmail, setGeneratedEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [snack, setSnack] = useState({ open: false, message: "", severity: "info" });

  // Vite uses import.meta.env. Guard it so this file is safe if run in other envs too.
  // Create a .env file in your project root with: VITE_EMAIL_API_URL=http://localhost:8080/api/email/generate
  const API_URL =
    typeof import.meta !== "undefined" &&
    import.meta.env &&
    import.meta.env.VITE_EMAIL_API_URL
      ? import.meta.env.VITE_EMAIL_API_URL
      : "http://localhost:8080/api/email/generate";

  const showSnack = (message, severity = "info") => setSnack({ open: true, message, severity });
  const closeSnack = () => setSnack((s) => ({ ...s, open: false }));

  const handleGenerate = async (e) => {
    e?.preventDefault();
    if (!emailContent.trim()) {
      showSnack("Please paste the email content to generate a reply.", "warning");
      return;
    }

    setIsLoading(true);
    try {
      const { data } = await axios.post(API_URL, { emailContent, tone });
      setGeneratedEmail(typeof data === "string" ? data : JSON.stringify(data, null, 2));
      showSnack("Reply generated", "success");
    } catch (err) {
      console.error(err);
      showSnack("Failed to generate reply. See console for details.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text || "");
      showSnack("Copied to clipboard", "success");
    } catch {
      showSnack("Copy failed", "error");
    }
  };

  const handleDownload = (text) => {
    const blob = new Blob([text || ""], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "generated-email.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showSnack("Downloaded generated email", "success");
  };

  return (
    <div className="min-h-screen flex flex-col bg-linear-to-b from-white via-sky-50 to-white">
      {/* NAV */}
      <header className="w-full sticky top-0 z-20 bg-white/70 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-lg sm:text-2xl font-semibold">Smart Email Reply Generator</h1>
          <div className="hidden sm:flex gap-2 items-center">
            <FormControl size="small" className="min-w-40">
              <InputLabel id="tone-label">Tone</InputLabel>
              <Select
                labelId="tone-label"
                id="tone"
                value={tone}
                label="Tone"
                onChange={(e) => setTone(e.target.value)}
              >
                <MenuItem value="PROFESSIONAL">Professional</MenuItem>
                <MenuItem value="FRIENDLY">Friendly</MenuItem>
                <MenuItem value="CASUAL">Casual</MenuItem>
              </Select>
            </FormControl>

            <button
              onClick={handleGenerate}
              className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg shadow-sm hover:scale-105 transition-transform"
              aria-label="Generate Reply"
            >
              {isLoading ? <CircularProgress size={20} /> : "Generate Reply"}
            </button>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="flex-1 max-w-6xl mx-auto px-4 py-6 w-full">
        <form onSubmit={handleGenerate} className="flex flex-col md:flex-row gap-4">
          {/* LEFT: Paste old email */}
          <section className="flex-1 flex flex-col">
            <label htmlFor="oldEmail" className="mb-2 text-sm font-medium text-gray-700">
              Original / Incoming Email
            </label>
            <textarea
              id="oldEmail"
              value={emailContent}
              onChange={(e) => setEmailContent(e.target.value)}
              placeholder="Paste the old email here..."
              className="w-full min-h-[220px] md:min-h-[360px] p-4 rounded-lg border border-gray-200 shadow-sm resize-y focus:outline-none focus:ring-2 focus:ring-sky-300"
              aria-label="Original email content"
            />

            <div className="mt-3 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setEmailContent("")}
                className="text-sm px-3 py-2 bg-gray-100 rounded-md hover:bg-gray-200"
              >
                Clear
              </button>

              <span className="text-sm text-gray-500">Characters: {emailContent.length}</span>
            </div>
          </section>

          {/* RIGHT: Generated email + actions */}
          <aside className="flex-1 flex flex-col">
            <div className="flex items-start justify-between">
              <label htmlFor="generated" className="mb-2 text-sm font-medium text-gray-700">
                Generated Reply
              </label>

              <div className="flex items-center gap-2">
                {/* Mobile tone + generate (when screen small) */}
                <div className="sm:hidden flex items-center gap-2">
                  <FormControl size="small" className="min-w-[140px]">
                    <InputLabel id="tone-label-mobile">Tone</InputLabel>
                    <Select
                      labelId="tone-label-mobile"
                      id="tone-mobile"
                      value={tone}
                      label="Tone"
                      onChange={(e) => setTone(e.target.value)}
                    >
                      <MenuItem value="PROFESSIONAL">Professional</MenuItem>
                      <MenuItem value="FRIENDLY">Friendly</MenuItem>
                      <MenuItem value="CASUAL">Casual</MenuItem>
                    </Select>
                  </FormControl>

                  <button
                    type="button"
                    onClick={handleGenerate}
                    className="flex items-center gap-2 bg-black text-white px-3 py-2 rounded-lg shadow-sm"
                  >
                    {isLoading ? <CircularProgress size={18} /> : "Generate"}
                  </button>
                </div>

                <Tooltip title="Copy generated reply">
                  <IconButton
                    onClick={() => handleCopy(generatedEmail)}
                    aria-label="Copy generated reply"
                    size="small"
                  >
                    <ContentCopyIcon />
                  </IconButton>
                </Tooltip>

                <Tooltip title="Download as .txt">
                  <IconButton
                    onClick={() => handleDownload(generatedEmail)}
                    aria-label="Download generated reply"
                    size="small"
                  >
                    <FileDownloadIcon />
                  </IconButton>
                </Tooltip>
              </div>
            </div>

            <textarea
              id="generated"
              value={generatedEmail}
              onChange={(e) => setGeneratedEmail(e.target.value)}
              placeholder="Generated email will appear here..."
              className="w-full flex-1 min-h-[220px] md:min-h-[360px] p-4 rounded-lg border border-gray-200 shadow-sm resize-y focus:outline-none focus:ring-2 focus:ring-sky-300"
              aria-label="Generated email"
            />

            <div className="mt-3 flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleCopy(generatedEmail)}
                className="px-3 py-2 bg-sky-600 text-white rounded-md hover:bg-sky-700"
              >
                Copy
              </button>

              <button
                type="button"
                onClick={() => handleDownload(generatedEmail)}
                className="px-3 py-2 border border-gray-200 rounded-md hover:bg-gray-50"
              >
                Download
              </button>

              <button
                type="button"
                onClick={() => setGeneratedEmail("")}
                className="px-3 py-2 bg-gray-100 rounded-md hover:bg-gray-200"
              >
                Clear
              </button>
            </div>
          </aside>
        </form>

        {/* Helpful footer / hint */}
        <div className="mt-6 text-sm text-gray-500">
          Tip: Use the tone selector to adjust the generated reply's style. Works on desktop and mobile.
        </div>
      </main>

      {/* sticky mobile bar */}
      <div className="sm:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-2rem)] max-w-3xl">
        <div className="flex items-center gap-2 bg-white p-3 rounded-xl shadow-lg">
          <FormControl size="small" className="flex-1">
            <InputLabel id="tone-label-sticky">Tone</InputLabel>
            <Select
              labelId="tone-label-sticky"
              id="tone-sticky"
              value={tone}
              label="Tone"
              onChange={(e) => setTone(e.target.value)}
            >
              <MenuItem value="PROFESSIONAL">Professional</MenuItem>
              <MenuItem value="FRIENDLY">Friendly</MenuItem>
              <MenuItem value="CASUAL">Casual</MenuItem>
            </Select>
          </FormControl>

          <button
            onClick={handleGenerate}
            className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-2"
            aria-label="Generate reply mobile"
          >
            {isLoading ? <CircularProgress size={18} /> : "Generate"}
          </button>
        </div>
      </div>

      <Snackbar open={snack.open} autoHideDuration={2800} onClose={closeSnack} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
        <Alert onClose={closeSnack} severity={snack.severity} sx={{ width: "100%" }}>
          {snack.message}
        </Alert>
      </Snackbar>
    </div>
  );
}
