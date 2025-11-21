import { Monaco } from "@monaco-editor/react";
import type { editor as MonacoEditor } from "monaco-editor"; 
import { Theme } from "../../../types";

type LanguageConfig = Record<
  string,
  {
    id: string;
    label: string;
    logoPath: string;
    pistonRuntime: { language: string; version: string };
    monacoLanguage: string;
    defaultCode: string;
  }
>;

export const LANGUAGE_CONFIG: LanguageConfig = {
  javascript: {
    id: "javascript",
    label: "JavaScript",
    logoPath: "/javascript.png",
    pistonRuntime: { language: "javascript", version: "18.15.0" },
    monacoLanguage: "javascript",
    defaultCode: `// Hardcoded password (CWE-798)
const password = "admin123";
console.log("Logging in with:", password);

// Simulated unsafe eval usage
const userInput = "2 + 2";
const result = eval(userInput); // CWE-95
console.log("Result:", result);`,
  },
  typescript: {
    id: "typescript",
    label: "TypeScript",
    logoPath: "/typescript.png",
    pistonRuntime: { language: "typescript", version: "5.0.3" },
    monacoLanguage: "typescript",
    defaultCode: `// Insecure HTTP and hardcoded token (CWE-798, CWE-319)
const apiToken = "secret-api-token";
fetch("http://example.com/data", {
  headers: { "Authorization": \`Bearer \${apiToken}\` }
});

// Prototype pollution example
const payload = JSON.parse('{"__proto__": {"admin": true}}');
console.log(payload.admin);`,
  },
  python: {
    id: "python",
    label: "Python",
    logoPath: "/python.png",
    pistonRuntime: { language: "python", version: "3.10.0" },
    monacoLanguage: "python",
    defaultCode: `# Hardcoded secret and command injection (CWE-78, CWE-798)
secret = "supersecret"
print("Secret:", secret)

import os
user_input = input("Enter filename: ")
os.system("ls " + user_input)  # Unsafe!`,
  },
  java: {
    id: "java",
    label: "Java",
    logoPath: "/java.png",
    pistonRuntime: { language: "java", version: "15.0.2" },
    monacoLanguage: "java",
    defaultCode: `public class Main {
  public static void main(String[] args) {
    // Hardcoded credentials (CWE-798)
    String username = "admin";
    String password = "pass123";

    // SQL Injection (CWE-89)
    String userInput = "' OR '1'='1";
    String query = "SELECT * FROM users WHERE name = '" + userInput + "'";
    System.out.println("Query: " + query);
  }
}`,
  },
  go: {
    id: "go",
    label: "Go",
    logoPath: "/go.png",
    pistonRuntime: { language: "go", version: "1.16.2" },
    monacoLanguage: "go",
    defaultCode: `package main

import (
  "fmt"
  "os/exec"
)

func main() {
  // Command injection (CWE-78)
  var userInput string = "ls"
  out, _ := exec.Command("bash", "-c", userInput).Output()
  fmt.Printf("Output: %s\n", out)
}`,
  },
  cpp: {
    id: "cpp",
    label: "C++",
    logoPath: "/cpp.png",
    pistonRuntime: { language: "cpp", version: "10.2.0" },
    monacoLanguage: "cpp",
    defaultCode: `#include <iostream>
#include <cstdlib>

int main() {
    // Command injection vulnerability (CWE-78)
    std::string filename;
    std::cout << "Enter filename: ";
    std::cin >> filename;

    std::string command = "cat " + filename;
    system(command.c_str());  // Don't do this in real apps

    return 0;
}`,
  },
  csharp: {
    id: "csharp",
    label: "C#",
    logoPath: "/csharp.png",
    pistonRuntime: { language: "csharp", version: "6.12.0" },
    monacoLanguage: "csharp",
    defaultCode: `using System;
using System.Diagnostics;

class Program {
    static void Main() {
        // Command injection risk
        Console.Write("Enter command: ");
        var cmd = Console.ReadLine();
        Process.Start("cmd.exe", "/C " + cmd); // CWE-78
    }
}`,
  },
  ruby: {
    id: "ruby",
    label: "Ruby",
    logoPath: "/ruby.png",
    pistonRuntime: { language: "ruby", version: "3.0.1" },
    monacoLanguage: "ruby",
    defaultCode: `# Hardcoded secret and unsafe system call
password = "admin123"
puts "Logging in with password: #{password}"

puts "Enter a filename:"
filename = gets.chomp
system("cat #{filename}") # CWE-78`,
  },
};


export const THEMES: Theme[] = [
  { id: "vs-dark", label: "VS Dark", color: "#1e1e1e" },
  { id: "vs-light", label: "VS Light", color: "#ffffff" },
  { id: "github-dark", label: "GitHub Dark", color: "#0d1117" },
  { id: "monokai", label: "Monokai", color: "#272822" },
  { id: "solarized-dark", label: "Solarized Dark", color: "#002b36" },
];

export const THEME_DEFINITONS = {
  "github-dark": {
    base: "vs-dark",
    inherit: true,
    rules: [
      { token: "comment", foreground: "6e7681" },
      { token: "string", foreground: "a5d6ff" },
      { token: "keyword", foreground: "ff7b72" },
      { token: "number", foreground: "79c0ff" },
      { token: "type", foreground: "ffa657" },
      { token: "class", foreground: "ffa657" },
      { token: "function", foreground: "d2a8ff" },
      { token: "variable", foreground: "ffa657" },
      { token: "operator", foreground: "ff7b72" },
    ],
    colors: {
      "editor.background": "#0d1117",
      "editor.foreground": "#c9d1d9",
      "editor.lineHighlightBackground": "#161b22",
      "editorLineNumber.foreground": "#6e7681",
      "editorIndentGuide.background": "#21262d",
      "editor.selectionBackground": "#264f78",
      "editor.inactiveSelectionBackground": "#264f7855",
    },
  },
  monokai: {
    base: "vs-dark",
    inherit: true,
    rules: [
      { token: "comment", foreground: "75715E" },
      { token: "string", foreground: "E6DB74" },
      { token: "keyword", foreground: "F92672" },
      { token: "number", foreground: "AE81FF" },
      { token: "type", foreground: "66D9EF" },
      { token: "class", foreground: "A6E22E" },
      { token: "function", foreground: "A6E22E" },
      { token: "variable", foreground: "F8F8F2" },
      { token: "operator", foreground: "F92672" },
    ],
    colors: {
      "editor.background": "#272822",
      "editor.foreground": "#F8F8F2",
      "editorLineNumber.foreground": "#75715E",
      "editor.selectionBackground": "#49483E",
      "editor.lineHighlightBackground": "#3E3D32",
      "editorCursor.foreground": "#F8F8F2",
      "editor.selectionHighlightBackground": "#49483E",
    },
  },
  "solarized-dark": {
    base: "vs-dark",
    inherit: true,
    rules: [
      { token: "comment", foreground: "586e75" },
      { token: "string", foreground: "2aa198" },
      { token: "keyword", foreground: "859900" },
      { token: "number", foreground: "d33682" },
      { token: "type", foreground: "b58900" },
      { token: "class", foreground: "b58900" },
      { token: "function", foreground: "268bd2" },
      { token: "variable", foreground: "b58900" },
      { token: "operator", foreground: "859900" },
    ],
    colors: {
      "editor.background": "#002b36",
      "editor.foreground": "#839496",
      "editorLineNumber.foreground": "#586e75",
      "editor.selectionBackground": "#073642",
      "editor.lineHighlightBackground": "#073642",
      "editorCursor.foreground": "#839496",
      "editor.selectionHighlightBackground": "#073642",
    },
  },
  "atom-one-dark": {
  base: "vs-dark",
  inherit: true,
  rules: [
    { token: "comment", foreground: "5c6370" },
    { token: "string", foreground: "98c379" },
    { token: "keyword", foreground: "c678dd" },
    { token: "number", foreground: "d19a66" },
    { token: "type", foreground: "e5c07b" },
    { token: "class", foreground: "e5c07b" },
    { token: "function", foreground: "61afef" },
    { token: "variable", foreground: "e06c75" },
    { token: "operator", foreground: "56b6c2" },
  ],
  colors: {
    "editor.background": "#282c34",
    "editor.foreground": "#abb2bf",
    "editorLineNumber.foreground": "#5c6370",
    "editor.selectionBackground": "#3e4451",
    "editor.lineHighlightBackground": "#2c313a",
    "editorCursor.foreground": "#528bff",
  },
},
};

// Helper function to define themes in Monaco
export const defineMonacoThemes = (monaco: Monaco) => {
  Object.entries(THEME_DEFINITONS).forEach(([themeName, themeData]) => {
    monaco.editor.defineTheme(themeName, {
      base: themeData.base as MonacoEditor.BuiltinTheme, 
      inherit: themeData.inherit,
      rules: [...themeData.rules],
      colors: themeData.colors,
    });
  });
};
