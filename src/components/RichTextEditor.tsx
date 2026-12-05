"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Bold,
  Code,
  Code2,
  Copy,
  Eraser,
  FileCode2,
  Image as ImageIcon,
  Indent,
  Italic,
  LayoutGrid,
  Link2,
  List,
  ListOrdered,
  Maximize2,
  Minimize2,
  Minus,
  Omega,
  Outdent,
  Quote,
  Redo2,
  Replace,
  Scissors,
  Search,
  Strikethrough,
  Subscript,
  Superscript,
  Table,
  Underline,
  Undo2,
  Unlink,
} from "lucide-react";

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  minHeightClass?: string;
}

const SPECIAL_SYMBOLS = ["₹", "€", "$", "£", "©", "®", "™", "•", "→", "✓", "★", "§", "±", "°", "×"];

export default function RichTextEditor({
  value,
  onChange,
  placeholder = "Write unlimited rich, structured SEO content here...",
  minHeightClass = "min-h-[240px]",
}: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement | null>(null);
  const savedRangeRef = useRef<Range | null>(null);
  const isInternalUpdateRef = useRef(false);

  const [sourceMode, setSourceMode] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [showBlocks, setShowBlocks] = useState(false);

  const [blockTag, setBlockTag] = useState<string>("p");
  const [fontFamily, setFontFamily] = useState<string>("inherit");
  const [fontSize, setFontSize] = useState<string>("16px");
  const [stylePreset, setStylePreset] = useState<string>("normal");

  const [textColor, setTextColor] = useState("#0f172a");
  const [highlightColor, setHighlightColor] = useState("#fef08a");

  const [activePopover, setActivePopover] = useState<
    "link" | "image" | "find" | "symbols" | "table" | null
  >(null);

  const [linkUrl, setLinkUrl] = useState("https://");
  const [imageUrl, setImageUrl] = useState("/images/flowzen-crm-lead-pipeline.png");
  const [imageAlt, setImageAlt] = useState("");
  const [findTerm, setFindTerm] = useState("");
  const [replaceTerm, setReplaceTerm] = useState("");
  const [tableRows, setTableRows] = useState(3);
  const [tableCols, setTableCols] = useState(3);

  // Sync incoming value when opening/switching posts or toggling source mode
  useEffect(() => {
    if (sourceMode) {
      return;
    }
    const el = editorRef.current;
    if (!el) {
      return;
    }
    if (isInternalUpdateRef.current) {
      isInternalUpdateRef.current = false;
      return;
    }
    if (el.innerHTML !== (value || "")) {
      el.innerHTML = value || "<p><br></p>";
    }
  }, [value, sourceMode]);

  const emitHtml = () => {
    const el = editorRef.current;
    if (!el) {
      return;
    }
    isInternalUpdateRef.current = true;
    onChange(el.innerHTML);
  };

  const saveSelection = () => {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
      const range = sel.getRangeAt(0);
      if (editorRef.current?.contains(range.commonAncestorContainer)) {
        savedRangeRef.current = range.cloneRange();
      }
    }
  };

  const restoreSelection = () => {
    const sel = window.getSelection();
    const el = editorRef.current;
    if (!el) {
      return;
    }
    el.focus();
    if (sel && savedRangeRef.current) {
      sel.removeAllRanges();
      sel.addRange(savedRangeRef.current);
    }
  };

  const execCmd = (command: string, commandVal?: string) => {
    if (sourceMode) {
      return;
    }
    restoreSelection();
    document.execCommand(command, false, commandVal);
    emitHtml();
  };

  const handleHeadingChange = (tag: string) => {
    setBlockTag(tag);
    if (sourceMode) {
      return;
    }
    restoreSelection();
    document.execCommand("formatBlock", false, `<${tag}>`);
    emitHtml();
  };

  const handleInsertHtml = (html: string) => {
    if (sourceMode) {
      onChange((value || "") + html);
      return;
    }
    restoreSelection();
    document.execCommand("insertHTML", false, html);
    emitHtml();
  };

  const handleStylePreset = (preset: string) => {
    setStylePreset(preset);
    if (sourceMode) {
      return;
    }
    restoreSelection();
    const selText = window.getSelection()?.toString() || "Highlighted content";
    if (preset === "callout") {
      handleInsertHtml(
        `<blockquote class="ck-callout">${selText}</blockquote><p><br></p>`
      );
    } else if (preset === "badge") {
      handleInsertHtml(
        `<span style="background:#e6fbf8;color:#087a6e;padding:2px 8px;border-radius:999px;font-weight:700;font-size:12px;">${selText}</span>&nbsp;`
      );
    } else if (preset === "lead") {
      handleInsertHtml(`<p style="font-size:19px;font-weight:600;color:#0f172a;">${selText}</p>`);
    }
    setStylePreset("normal");
  };

  const handleFontChange = (font: string) => {
    setFontFamily(font);
    execCmd("fontName", font);
  };

  const handleFontSizeChange = (sizePx: string) => {
    setFontSize(sizePx);
    if (sourceMode) {
      return;
    }
    restoreSelection();
    const selText = window.getSelection()?.toString();
    if (selText) {
      handleInsertHtml(`<span style="font-size:${sizePx};">${selText}</span>`);
    }
  };

  const handleApplyLink = () => {
    const clean = linkUrl.trim();
    if (!clean || clean === "https://") {
      setActivePopover(null);
      return;
    }
    execCmd("createLink", clean);
    setActivePopover(null);
    setLinkUrl("https://");
  };

  const handleApplyImage = () => {
    const src = imageUrl.trim();
    if (!src) {
      setActivePopover(null);
      return;
    }
    const safeAlt = (imageAlt.trim() || "Article image").replace(/"/g, "&quot;");
    const safeSrc = src.replace(/"/g, "&quot;");
    handleInsertHtml(
      `<figure><img src="${safeSrc}" alt="${safeAlt}" /><figcaption>${safeAlt}</figcaption></figure><p><br></p>`
    );
    setActivePopover(null);
    setImageAlt("");
  };

  const handleInsertTable = () => {
    const rows = Math.max(1, Math.min(12, tableRows));
    const cols = Math.max(1, Math.min(8, tableCols));
    let headerCells = "";
    for (let c = 1; c <= cols; c++) {
      headerCells += `<th>Column ${c}</th>`;
    }
    let bodyRows = "";
    for (let r = 1; r < rows; r++) {
      let rowCells = "";
      for (let c = 1; c <= cols; c++) {
        rowCells += `<td>Data ${r}.${c}</td>`;
      }
      bodyRows += `<tr>${rowCells}</tr>`;
    }
    handleInsertHtml(
      `<table><thead><tr>${headerCells}</tr></thead><tbody>${bodyRows}</tbody></table><p><br></p>`
    );
    setActivePopover(null);
  };

  const handleInsertCodeBlock = () => {
    handleInsertHtml(
      `<pre><code>// Rich Code / JSON Example\n{\n  "status": "active",\n  "automation": true\n}</code></pre><p><br></p>`
    );
  };

  const handleFindReplaceAll = () => {
    if (!findTerm) {
      return;
    }
    const nextHtml = (value || "").split(findTerm).join(replaceTerm);
    isInternalUpdateRef.current = false;
    onChange(nextHtml);
    if (!sourceMode && editorRef.current) {
      editorRef.current.innerHTML = nextHtml;
    }
    setActivePopover(null);
  };

  const plainText = (value || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const wordCount = plainText ? plainText.split(" ").length : 0;
  const charCount = plainText.length;

  const btnCls =
    "p-1.5 rounded-md text-slate-600 hover:text-slate-950 hover:bg-slate-200/80 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed";

  return (
    <div
      className={
        isMaximized
          ? "fixed inset-3 sm:inset-6 z-[999] flex flex-col rounded-2xl border-2 border-[#0FD4C0] bg-white shadow-2xl overflow-hidden"
          : "rounded-xl border border-slate-300 bg-white overflow-hidden shadow-xs focus-within:ring-2 focus-within:ring-[#0FD4C0]"
      }
    >
      {/* FULL CKEditor Multi-Row Classic Toolbar */}
      <div className="bg-[#f4f5f7] border-b border-slate-300 px-2.5 py-2 space-y-1.5 select-none">
        {/* ROW 1: Source, Clipboard, Undo/Redo, Find & Replace, Utilities */}
        <div className="flex flex-wrap items-center gap-1 border-b border-slate-200/90 pb-1.5">
          <button
            type="button"
            onClick={() => setSourceMode(!sourceMode)}
            className={`px-2.5 py-1 rounded-md border text-[11px] font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
              sourceMode
                ? "bg-slate-900 text-[#0FD4C0] border-slate-900"
                : "bg-white text-slate-800 border-slate-300 hover:bg-slate-100"
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>{sourceMode ? "Visual Mode" : "Source"}</span>
          </button>

          <span className="h-5 w-px bg-slate-300 mx-1" />

          <button
            type="button"
            disabled={sourceMode}
            onMouseDown={(e) => {
              e.preventDefault();
              execCmd("cut");
            }}
            title="Cut"
            className={btnCls}
          >
            <Scissors className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={sourceMode}
            onMouseDown={(e) => {
              e.preventDefault();
              execCmd("copy");
            }}
            title="Copy"
            className={btnCls}
          >
            <Copy className="w-3.5 h-3.5" />
          </button>

          <span className="h-5 w-px bg-slate-300 mx-1" />

          <button
            type="button"
            disabled={sourceMode}
            onMouseDown={(e) => {
              e.preventDefault();
              execCmd("undo");
            }}
            title="Undo"
            className={btnCls}
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={sourceMode}
            onMouseDown={(e) => {
              e.preventDefault();
              execCmd("redo");
            }}
            title="Redo"
            className={btnCls}
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>

          <span className="h-5 w-px bg-slate-300 mx-1" />

          <button
            type="button"
            onClick={() => setActivePopover(activePopover === "find" ? null : "find")}
            title="Find & Replace"
            className={`${btnCls} flex items-center gap-1 text-[11px] font-semibold ${
              activePopover === "find" ? "bg-[#0FD4C0]/25 text-[#087a6e]" : ""
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            <Replace className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            disabled={sourceMode}
            onMouseDown={(e) => {
              e.preventDefault();
              setShowBlocks(!showBlocks);
            }}
            title="Show HTML Blocks"
            className={`${btnCls} ${showBlocks ? "bg-sky-100 text-sky-800" : ""}`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setIsMaximized(!isMaximized)}
            title={isMaximized ? "Exit Fullscreen" : "Maximize Editor"}
            className={`ml-auto px-2.5 py-1 rounded-md border text-[11px] font-bold flex items-center gap-1 cursor-pointer ${
              isMaximized
                ? "bg-[#0FD4C0] text-slate-950 border-[#0FD4C0]"
                : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100"
            }`}
          >
            {isMaximized ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span>{isMaximized ? "Minimize" : "Maximize"}</span>
          </button>
        </div>

        {/* ROW 2: Formatting, Sub/Super, Lists, Indent, Quote, Align, Links, Media & Tables */}
        <div className="flex flex-wrap items-center gap-0.5 border-b border-slate-200/90 pb-1.5">
          <button
            type="button"
            disabled={sourceMode}
            onMouseDown={(e) => {
              e.preventDefault();
              execCmd("bold");
            }}
            title="Bold"
            className={btnCls}
          >
            <Bold className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={sourceMode}
            onMouseDown={(e) => {
              e.preventDefault();
              execCmd("italic");
            }}
            title="Italic"
            className={btnCls}
          >
            <Italic className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={sourceMode}
            onMouseDown={(e) => {
              e.preventDefault();
              execCmd("underline");
            }}
            title="Underline"
            className={btnCls}
          >
            <Underline className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={sourceMode}
            onMouseDown={(e) => {
              e.preventDefault();
              execCmd("strikeThrough");
            }}
            title="Strikethrough"
            className={btnCls}
          >
            <Strikethrough className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={sourceMode}
            onMouseDown={(e) => {
              e.preventDefault();
              execCmd("subscript");
            }}
            title="Subscript"
            className={btnCls}
          >
            <Subscript className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={sourceMode}
            onMouseDown={(e) => {
              e.preventDefault();
              execCmd("superscript");
            }}
            title="Superscript"
            className={btnCls}
          >
            <Superscript className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={sourceMode}
            onMouseDown={(e) => {
              e.preventDefault();
              execCmd("removeFormat");
            }}
            title="Remove Formatting"
            className={btnCls}
          >
            <Eraser className="w-3.5 h-3.5" />
          </button>

          <span className="h-5 w-px bg-slate-300 mx-1" />

          <button
            type="button"
            disabled={sourceMode}
            onMouseDown={(e) => {
              e.preventDefault();
              execCmd("insertOrderedList");
            }}
            title="Numbered List"
            className={btnCls}
          >
            <ListOrdered className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={sourceMode}
            onMouseDown={(e) => {
              e.preventDefault();
              execCmd("insertUnorderedList");
            }}
            title="Bulleted List"
            className={btnCls}
          >
            <List className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={sourceMode}
            onMouseDown={(e) => {
              e.preventDefault();
              execCmd("outdent");
            }}
            title="Decrease Indent"
            className={btnCls}
          >
            <Outdent className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={sourceMode}
            onMouseDown={(e) => {
              e.preventDefault();
              execCmd("indent");
            }}
            title="Increase Indent"
            className={btnCls}
          >
            <Indent className="w-3.5 h-3.5" />
          </button>

          <span className="h-5 w-px bg-slate-300 mx-1" />

          <button
            type="button"
            disabled={sourceMode}
            onMouseDown={(e) => {
              e.preventDefault();
              handleHeadingChange("blockquote");
            }}
            title="Blockquote"
            className={btnCls}
          >
            <Quote className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={sourceMode}
            onMouseDown={(e) => {
              e.preventDefault();
              handleInsertCodeBlock();
            }}
            title="Code Block"
            className={btnCls}
          >
            <FileCode2 className="w-3.5 h-3.5" />
          </button>

          <span className="h-5 w-px bg-slate-300 mx-1" />

          <button
            type="button"
            disabled={sourceMode}
            onMouseDown={(e) => {
              e.preventDefault();
              execCmd("justifyLeft");
            }}
            title="Align Left"
            className={btnCls}
          >
            <AlignLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={sourceMode}
            onMouseDown={(e) => {
              e.preventDefault();
              execCmd("justifyCenter");
            }}
            title="Align Center"
            className={btnCls}
          >
            <AlignCenter className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={sourceMode}
            onMouseDown={(e) => {
              e.preventDefault();
              execCmd("justifyRight");
            }}
            title="Align Right"
            className={btnCls}
          >
            <AlignRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={sourceMode}
            onMouseDown={(e) => {
              e.preventDefault();
              execCmd("justifyFull");
            }}
            title="Justify"
            className={btnCls}
          >
            <AlignJustify className="w-3.5 h-3.5" />
          </button>

          <span className="h-5 w-px bg-slate-300 mx-1" />

          <button
            type="button"
            disabled={sourceMode}
            onClick={() => {
              saveSelection();
              setActivePopover(activePopover === "link" ? null : "link");
            }}
            title="Insert Link"
            className={`${btnCls} ${activePopover === "link" ? "bg-[#0FD4C0]/25 text-[#087a6e]" : ""}`}
          >
            <Link2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={sourceMode}
            onMouseDown={(e) => {
              e.preventDefault();
              execCmd("unlink");
            }}
            title="Remove Link"
            className={btnCls}
          >
            <Unlink className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={sourceMode}
            onClick={() => {
              saveSelection();
              setActivePopover(activePopover === "image" ? null : "image");
            }}
            title="Insert Image"
            className={`${btnCls} ${activePopover === "image" ? "bg-[#0FD4C0]/25 text-[#087a6e]" : ""}`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={sourceMode}
            onClick={() => {
              saveSelection();
              setActivePopover(activePopover === "table" ? null : "table");
            }}
            title="Insert Table"
            className={`${btnCls} ${activePopover === "table" ? "bg-[#0FD4C0]/25 text-[#087a6e]" : ""}`}
          >
            <Table className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={sourceMode}
            onMouseDown={(e) => {
              e.preventDefault();
              execCmd("insertHorizontalRule");
            }}
            title="Horizontal Divider"
            className={btnCls}
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={sourceMode}
            onClick={() => {
              saveSelection();
              setActivePopover(activePopover === "symbols" ? null : "symbols");
            }}
            title="Insert Special Symbol"
            className={`${btnCls} ${activePopover === "symbols" ? "bg-[#0FD4C0]/25 text-[#087a6e]" : ""}`}
          >
            <Omega className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* ROW 3: Styles, Format, Font, Size, Text Color, Background Color */}
        <div className="flex flex-wrap items-center gap-2 pt-0.5">
          <select
            aria-label="Styles"
            disabled={sourceMode}
            value={stylePreset}
            onChange={(e) => handleStylePreset(e.target.value)}
            className="px-2 py-1 rounded bg-white border border-slate-300 text-[11px] font-semibold text-slate-700 outline-none cursor-pointer disabled:opacity-50"
          >
            <option value="normal">Styles</option>
            <option value="lead">Lead Intro Paragraph</option>
            <option value="callout">Teal Highlight Quote</option>
            <option value="badge">Inline Pill Badge</option>
          </select>

          <select
            aria-label="Format"
            disabled={sourceMode}
            value={blockTag}
            onChange={(e) => handleHeadingChange(e.target.value)}
            className="px-2 py-1 rounded bg-white border border-slate-300 text-[11px] font-semibold text-slate-700 outline-none cursor-pointer disabled:opacity-50"
          >
            <option value="p">Format: Normal</option>
            <option value="h1">Heading 1 (H1)</option>
            <option value="h2">Heading 2 (H2)</option>
            <option value="h3">Heading 3 (H3)</option>
            <option value="h4">Heading 4 (H4)</option>
            <option value="pre">Code / Preformatted</option>
          </select>

          <select
            aria-label="Font"
            disabled={sourceMode}
            value={fontFamily}
            onChange={(e) => handleFontChange(e.target.value)}
            className="px-2 py-1 rounded bg-white border border-slate-300 text-[11px] font-semibold text-slate-700 outline-none cursor-pointer disabled:opacity-50"
          >
            <option value="inherit">Font: Default</option>
            <option value="Arial, sans-serif">Arial / Sans</option>
            <option value="Georgia, serif">Georgia Serif</option>
            <option value="'Courier New', monospace">Monospace</option>
          </select>

          <select
            aria-label="Size"
            disabled={sourceMode}
            value={fontSize}
            onChange={(e) => handleFontSizeChange(e.target.value)}
            className="px-2 py-1 rounded bg-white border border-slate-300 text-[11px] font-semibold text-slate-700 outline-none cursor-pointer disabled:opacity-50"
          >
            <option value="16px">Size: Default</option>
            <option value="13px">13px</option>
            <option value="15px">15px</option>
            <option value="17px">17px (Readable)</option>
            <option value="20px">20px</option>
            <option value="24px">24px</option>
            <option value="28px">28px</option>
          </select>

          {/* Text Color Picker */}
          <label
            title="Text Color"
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-slate-300 text-[11px] font-black text-slate-700 cursor-pointer"
          >
            <span className="underline decoration-2" style={{ textDecorationColor: textColor }}>
              A
            </span>
            <input
              type="color"
              disabled={sourceMode}
              value={textColor}
              onChange={(e) => {
                setTextColor(e.target.value);
                execCmd("foreColor", e.target.value);
              }}
              className="w-4 h-4 p-0 border-0 bg-transparent cursor-pointer"
            />
          </label>

          {/* Highlight / Background Color Picker */}
          <label
            title="Background Highlight Color"
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-slate-300 text-[11px] font-black text-slate-700 cursor-pointer"
          >
            <span className="px-1 rounded text-slate-900" style={{ backgroundColor: highlightColor }}>
              A
            </span>
            <input
              type="color"
              disabled={sourceMode}
              value={highlightColor}
              onChange={(e) => {
                setHighlightColor(e.target.value);
                execCmd("hiliteColor", e.target.value);
              }}
              className="w-4 h-4 p-0 border-0 bg-transparent cursor-pointer"
            />
          </label>
        </div>
      </div>

      {/* Inline Utility Popovers */}
      {activePopover === "find" && (
        <div className="bg-slate-100 border-b border-slate-300 px-3 py-2 flex flex-wrap items-center gap-2 text-xs">
          <input
            type="text"
            value={findTerm}
            onChange={(e) => setFindTerm(e.target.value)}
            placeholder="Find text..."
            className="px-2.5 py-1 rounded bg-white border border-slate-300 text-xs outline-none"
          />
          <input
            type="text"
            value={replaceTerm}
            onChange={(e) => setReplaceTerm(e.target.value)}
            placeholder="Replace with..."
            className="px-2.5 py-1 rounded bg-white border border-slate-300 text-xs outline-none"
          />
          <button
            type="button"
            onClick={handleFindReplaceAll}
            className="px-3 py-1 rounded bg-slate-900 text-white font-bold cursor-pointer"
          >
            Replace All
          </button>
          <button
            type="button"
            onClick={() => setActivePopover(null)}
            className="px-2 py-1 text-slate-600 font-semibold cursor-pointer"
          >
            Close
          </button>
        </div>
      )}

      {activePopover === "link" && !sourceMode && (
        <div className="bg-cyan-50 border-b border-cyan-200 px-3 py-2 flex flex-wrap items-center gap-2 text-xs">
          <span className="font-bold text-cyan-900">URL:</span>
          <input
            type="text"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            placeholder="https://flowzen.in/products/real-estate-crm"
            className="flex-1 min-w-[200px] px-2.5 py-1 rounded bg-white border border-cyan-300 text-xs font-mono outline-none"
          />
          <button
            type="button"
            onClick={handleApplyLink}
            className="px-3 py-1 rounded bg-[#0FD4C0] text-slate-950 font-bold cursor-pointer"
          >
            Insert Link
          </button>
          <button
            type="button"
            onClick={() => setActivePopover(null)}
            className="px-2 py-1 text-slate-500 font-semibold cursor-pointer"
          >
            Cancel
          </button>
        </div>
      )}

      {activePopover === "image" && !sourceMode && (
        <div className="bg-emerald-50 border-b border-emerald-200 px-3 py-2 flex flex-wrap items-center gap-2 text-xs">
          <input
            type="text"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="Image URL (/images/...)"
            className="flex-1 min-w-[160px] px-2.5 py-1 rounded bg-white border border-emerald-300 text-xs font-mono outline-none"
          />
          <input
            type="text"
            value={imageAlt}
            onChange={(e) => setImageAlt(e.target.value)}
            placeholder="Image ALT Text (SEO)"
            className="flex-1 min-w-[140px] px-2.5 py-1 rounded bg-white border border-emerald-300 text-xs outline-none"
          />
          <button
            type="button"
            onClick={handleApplyImage}
            className="px-3 py-1 rounded bg-emerald-600 text-white font-bold cursor-pointer"
          >
            Embed Image
          </button>
          <button
            type="button"
            onClick={() => setActivePopover(null)}
            className="px-2 py-1 text-slate-500 font-semibold cursor-pointer"
          >
            Cancel
          </button>
        </div>
      )}

      {activePopover === "table" && !sourceMode && (
        <div className="bg-indigo-50 border-b border-indigo-200 px-3 py-2 flex flex-wrap items-center gap-2 text-xs">
          <label className="font-bold text-indigo-900">Rows:</label>
          <input
            type="number"
            min={1}
            max={12}
            value={tableRows}
            onChange={(e) => setTableRows(Number(e.target.value) || 3)}
            className="w-16 px-2 py-1 rounded bg-white border border-indigo-300 text-xs"
          />
          <label className="font-bold text-indigo-900">Cols:</label>
          <input
            type="number"
            min={1}
            max={8}
            value={tableCols}
            onChange={(e) => setTableCols(Number(e.target.value) || 3)}
            className="w-16 px-2 py-1 rounded bg-white border border-indigo-300 text-xs"
          />
          <button
            type="button"
            onClick={handleInsertTable}
            className="px-3 py-1 rounded bg-indigo-600 text-white font-bold cursor-pointer"
          >
            Insert Table
          </button>
          <button
            type="button"
            onClick={() => setActivePopover(null)}
            className="px-2 py-1 text-slate-500 font-semibold cursor-pointer"
          >
            Cancel
          </button>
        </div>
      )}

      {activePopover === "symbols" && !sourceMode && (
        <div className="bg-amber-50 border-b border-amber-200 px-3 py-2 flex flex-wrap items-center gap-1.5 text-xs">
          {SPECIAL_SYMBOLS.map((sym) => (
            <button
              key={sym}
              type="button"
              onClick={() => {
                handleInsertHtml(sym);
                setActivePopover(null);
              }}
              className="w-7 h-7 rounded bg-white border border-amber-300 font-bold text-slate-800 hover:bg-amber-100 cursor-pointer"
            >
              {sym}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setActivePopover(null)}
            className="ml-auto px-2 py-1 text-slate-500 font-semibold cursor-pointer"
          >
            Close
          </button>
        </div>
      )}

      {/* Visual WYSIWYG Canvas OR Raw HTML Source Code (Unlimited Length, Resizable) */}
      {sourceMode ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full p-4 bg-slate-950 text-emerald-300 font-mono text-xs leading-relaxed outline-none resize-y ${
            isMaximized ? "flex-1" : minHeightClass
          }`}
        />
      ) : (
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onInput={emitHtml}
          onBlur={() => {
            saveSelection();
            emitHtml();
          }}
          onMouseUp={saveSelection}
          onKeyUp={saveSelection}
          data-placeholder={placeholder}
          className={`blog-rich-content w-full p-4 sm:p-6 bg-white text-slate-800 outline-none overflow-y-auto resize-y ${
            showBlocks ? "show-editor-blocks" : ""
          } ${isMaximized ? "flex-1" : minHeightClass}`}
        />
      )}

      {/* Editor Status Footer */}
      <div className="border-t border-slate-200 bg-[#f8fafc] px-3.5 py-1.5 flex items-center justify-between text-[10px] font-mono text-slate-500">
        <span>
          Flowzen CKEditor Classic &bull; {sourceMode ? "HTML Source Mode" : "Unlimited Rich Content Mode"}
        </span>
        <span>
          {wordCount} words &bull; {charCount} chars
        </span>
      </div>
    </div>
  );
}
