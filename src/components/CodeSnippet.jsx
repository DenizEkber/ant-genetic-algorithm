import React from 'react';
// Bu komponent üçün 'react-syntax-highlighter' paketi lazımdır:
// npm install react-syntax-highlighter
// Əgər quraşdırmaq istəmirsinizsə, sadəcə <pre><code>...</code></pre> istifadə edin.
// Mən sadəlik üçün <pre> istifadə edəcəm.

const CodeSnippet = ({ codeString, title }) => {
  return (
    <div className="bg-gray-900 text-left rounded-lg shadow-lg overflow-hidden my-4 w-full max-w-2xl mx-auto">
      <div className="bg-gray-700 px-4 py-2">
        <span className="text-gray-200 text-sm font-medium">{title}</span>
      </div>
      <pre className="p-4 text-sm text-yellow-300 overflow-x-auto">
        <code>{codeString}</code>
      </pre>
    </div>
  );
};

export default CodeSnippet;