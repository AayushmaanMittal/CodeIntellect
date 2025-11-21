import { CodeEditorState } from "./../types/index";
import { LANGUAGE_CONFIG } from "C:/Users/aayue/OneDrive/Desktop/Major Project/src/app/(home)/_constants";
import { create } from "zustand";
import { editor } from "monaco-editor";

const getInitialState = () => {
  if (typeof window === "undefined") {
    return {
      language: "javascript",
      theme: "vs-dark",
    };
  }

  return {
    language: localStorage.getItem("editor-language") || "javascript",
    theme: localStorage.getItem("editor-theme") || "vs-dark",
  };
};

export const useCodeEditorStore = create<CodeEditorState>((set, get) => {
  const initialState = getInitialState();

  return {
    ...initialState,

    output: "",
    isRunning: false,
    error: null,
    editor: null,
    executionResult: null,

    explanation: null,
    fixedCode: null,

    // ---------------------------------------------------------------------
    // SETTERS
    // ---------------------------------------------------------------------

    setIsRunning: (val: boolean) => {
      console.log("[Store] setIsRunning:", val);
      set({ isRunning: val });
    },

    setExplanation: (explanation: string) => {
      console.log("[Store] setExplanation:", explanation.slice(0, 150));
      set({ explanation });
    },

    setFixedCode: (fixedCode: string) => {
      console.log("[Store] setFixedCode:", fixedCode?.slice(0, 150));
      set({ fixedCode });
    },

    // Get code from Monaco
    getCode: () => {
      const code = get().editor?.getValue() || "";
      return code;
    },

    // Monaco editor setup
    setEditor: (editorInstance: editor.IStandaloneCodeEditor) => {
      if (!editorInstance) return;
      const savedCode = localStorage.getItem(
        `editor-code-${get().language}`
      );

      try {
        if (savedCode) editorInstance.setValue(savedCode);
      } catch (e) {
        console.warn("Editor not ready", e);
      }

      console.log("[Store] Editor instance set");
      set({ editor: editorInstance });
    },

    setTheme: (theme: string) => {
      localStorage.setItem("editor-theme", theme);
      set({ theme });
    },

    setLanguage: (language: string) => {
      const currentCode = get().editor?.getValue();
      if (currentCode) {
        localStorage.setItem(
          `editor-code-${get().language}`,
          currentCode
        );
      }

      localStorage.setItem("editor-language", language);

      console.log("[Store] Language switched:", language);

      set({
        language,
        output: "",
        error: null,
        explanation: null,
        fixedCode: null, // Reset only when switching language
      });
    },

    // ---------------------------------------------------------------------
    // LLM — Vulnerability Analysis
    // ---------------------------------------------------------------------

    analyzeVulnerabilities: async () => {
      const code = get().getCode();
      const language = get().language;

      console.log("[Store] analyzeVulnerabilities: Start");

      if (!code) {
        set({ error: "Please enter some code" });
        return;
      }

      set({
        isRunning: true,
        error: null,
        explanation: null,
        fixedCode: null,
      });

      try {
        const response = await fetch("http://localhost:8000/explain", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code, language, similar: [] }),
        });

        const data = await response.json();
        console.log("[Store] Backend response:", data);

        const fixed =
          data.fixed_code ??
          data.fixedCode ??
          data["fixed-code"] ??
          null;

        console.log("[Store] Extracted fixedCode:", fixed?.slice(0, 150));

        set({
          explanation: data.report,
          fixedCode: fixed,
        });

      } catch (err) {
        console.error("[Store] analyzeVulnerabilities ERROR:", err);
        set({ error: "Error analyzing code" });
      } finally {
        set({ isRunning: false });
      }
    },

    // ---------------------------------------------------------------------
    // Piston Code Runner
    // ---------------------------------------------------------------------

    runCode: async () => {
      const { language, getCode, editor } = get();

      if (!editor) {
        console.warn("Editor not ready yet");
        return;
      }

      const code = getCode();
      if (!code) {
        set({ error: "Please enter some code" });
        return;
      }

      set({ isRunning: true, error: null, output: "" });

      try {
        const runtime = LANGUAGE_CONFIG[language].pistonRuntime;

        const response = await fetch("https://emkc.org/api/v2/piston/execute", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            language: runtime.language,
            version: runtime.version,
            files: [{ content: code }],
          }),
        });

        const data = await response.json();
        const output = data.run?.output?.trim() || "";

        set({
          output,
          error: null,
          executionResult: { code, output, error: null },
        });

      } catch (err) {
        console.log("Error running code:", err);
        set({
          error: "Error running code",
          executionResult: { code, output: "", error: "Error running code" },
        });
      } finally {
        set({ isRunning: false });
      }
    },
  };
});

// Helper
export const getExecutionResult = () =>
  useCodeEditorStore.getState().executionResult;
