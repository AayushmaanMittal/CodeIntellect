"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, File, Folder } from "lucide-react";

/**
 * Represents a file or directory in the file tree
 */
interface FileNode {
  name: string;
  type: "file" | "directory";
  children?: FileNode[];
  content?: string; // Content of the file if it's a file node
}

/**
 * Props for the FileExplorer component
 */
interface FileExplorerProps {
  onFileSelect: (filePath: string, content?: string) => void;
}

/**
 * Sample vulnerable application structure for demonstration
 * Contains three files with different types of security vulnerabilities:
 * 1. server.js - SQL Injection vulnerability
 * 2. client.js - XSS and IDOR vulnerabilities
 * 3. config.js - Hardcoded credentials and weak secrets
 */
const sampleFiles: FileNode[] = [
  {
    name: "vulnerable-app",
    type: "directory",
    children: [
      // -------------------------
      // JavaScript
      // -------------------------
      {
        name: "javascript.js",
        type: "file",
        content: `const express = require('express');
const app = express();
app.use(express.json());

app.post('/login', (req, res) => {
  const q = "SELECT * FROM users WHERE user='" + req.body.user + "'";
  db.query(q, (err, result) => res.json(result));
});

app.listen(3000);`
      },

      // -------------------------
      // Python
      // -------------------------
      {
        name: "python.py",
        type: "file",
        content: `import sqlite3
from flask import Flask, request

app = Flask(__name__)
db = sqlite3.connect('users.db', check_same_thread=False)

@app.route('/user')
def user():
    q = "SELECT * FROM users WHERE id=" + request.args['id']
    return db.execute(q).fetchall()`
      },

      // -------------------------
      // Java
      // -------------------------
      {
        name: "java.java",
        type: "file",
        content: `import java.sql.*;

public class App {
    public static void main(String[] args) throws Exception {
        Connection c = DriverManager.getConnection("jdbc:mysql://localhost/test","root","123");
        String q = "SELECT * FROM users WHERE name='" + args[0] + "'";
        Statement s = c.createStatement();
        ResultSet rs = s.executeQuery(q);
    }
}`
      },

      // -------------------------
      // C
      // -------------------------
      {
        name: "c.c",
        type: "file",
        content: `#include <stdio.h>
#include <string.h>

int main() {
    char buffer[10];
    gets(buffer);
    printf("Input: %s", buffer);
    return 0;
}`
      },

      // -------------------------
      // C++
      // -------------------------
      {
        name: "cpp.cpp",
        type: "file",
        content: `#include <iostream>
#include <cstring>
using namespace std;

int main() {
    char name[8];
    strcpy(name, "AAAAAAAAAAAAAAAAA");
    cout << name;
    return 0;
}`
      },

      // -------------------------
      // PHP
      // -------------------------
      {
        name: "php.php",
        type: "file",
        content: `<?php
$id = $_GET['id'];
$q = "SELECT * FROM users WHERE id=$id";
mysqli_query($conn, $q);
echo "Hello " . $_GET['name'];
?>`
      },

      // -------------------------
      // Go
      // -------------------------
      {
        name: "go.go",
        type: "file",
        content: `package main
import("os/exec"; "net/http")

func handler(w http.ResponseWriter, r *http.Request) {
    cmd := r.URL.Query().Get("cmd")
    out,_ := exec.Command(cmd).Output()
    w.Write(out)
}

func main() { http.HandleFunc("/", handler); http.ListenAndServe(":8080", nil) }`
      },

      // -------------------------
      // Rust
      // -------------------------
      {
        name: "rust.rs",
        type: "file",
        content: `use std::process::Command;

fn main() {
    let cmd = std::env::args().nth(1).unwrap();
    let out = Command::new(cmd).output().unwrap();
    println!("{:?}", out);
}`
      },

      // -------------------------
      // TypeScript
      // -------------------------
      {
        name: "typescript.ts",
        type: "file",
        content: `import express from "express";
const app = express();
app.use(express.json());

app.post("/run", (req,res)=>{
  eval(req.body.code);
  res.send("ok");
});

app.listen(4000);`
      },

      // -------------------------
      // Bash
      // -------------------------
      {
        name: "bash.sh",
        type: "file",
        content: `#!/bin/bash
cmd="$1"
bash -c "$cmd"
echo "Done"`
      }
    ]
  }
];


/**
 * FileExplorer component that displays a tree view of files and directories
 * Allows users to navigate through the file structure and select files
 */
function FileExplorer({ onFileSelect }: FileExplorerProps) {
  // Track which directories are expanded
  const [expandedDirs, setExpandedDirs] = useState<Set<string>>(new Set(["vulnerable-app"]));

  /**
   * Toggles the expanded state of a directory
   * @param path - The path of the directory to toggle
   */
  const toggleDirectory = (path: string) => {
    const newExpanded = new Set(expandedDirs);
    if (newExpanded.has(path)) {
      newExpanded.delete(path);
    } else {
      newExpanded.add(path);
    }
    setExpandedDirs(newExpanded);
  };

  /**
   * Recursively renders the file tree
   * @param nodes - Array of file/directory nodes to render
   * @param path - Current path in the tree
   * @returns JSX elements representing the file tree
   */
  const renderFileTree = (nodes: FileNode[], path: string = "") => {
    return nodes.map((node) => {
      const currentPath = path ? `${path}/${node.name}` : node.name;
      const isExpanded = expandedDirs.has(currentPath);

      if (node.type === "directory") {
        return (
          <div key={currentPath}>
            <button
              onClick={() => toggleDirectory(currentPath)}
              className="flex items-center gap-1.5 px-2 py-1 w-full text-left text-white/70 hover:text-white hover:bg-white/5 rounded-md transition-colors"
            >
              {isExpanded ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
              <Folder className="w-4 h-4 text-blue-400" />
              <span className="text-sm">{node.name}</span>
            </button>
            {isExpanded && node.children && (
              <div className="ml-4 mt-1">
                {renderFileTree(node.children, currentPath)}
              </div>
            )}
          </div>
        );
      }

      return (
        <button
          key={currentPath}
          onClick={() => onFileSelect(currentPath, node.content)}
          className="flex items-center gap-1.5 px-2 py-1 w-full text-left text-white/70 hover:text-white hover:bg-white/5 rounded-md transition-colors"
        >
          <File className="w-4 h-4 text-gray-400" />
          <span className="text-sm">{node.name}</span>
        </button>
      );
    });
  };

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-2">
        <div className="text-xs font-medium text-white/50 mb-2 px-2">EXPLORER</div>
        {renderFileTree(sampleFiles)}
      </div>
    </div>
  );
}

export default FileExplorer; 