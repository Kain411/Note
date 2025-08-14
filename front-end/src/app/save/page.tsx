'use client';

import { useRef, useState } from 'react';

export default function AppLayout() {
  const editorRef = useRef<HTMLDivElement>(null);
  const [htmlContent, setHtmlContent] = useState('');

  const handleBoldClick = () => {
    document.execCommand('bold');
  }

  const handleGetText = () => {
    if (!editorRef.current) return;

    const html = editorRef.current.innerHTML;
    setHtmlContent(html);

    console.log("HTML Content:", html);
  }

  return (
    <div style={{ padding: 20 }}>
      <div style={{ marginBottom: 10 }}>
        <button onClick={handleBoldClick}><b>B</b></button>
        <button onClick={handleGetText} style={{ marginLeft: 10 }}>Get HTML</button>
      </div>

      <div 
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        style={{
          minHeight: 150,
          border: '1px solid #ccc',
          padding: 10,
          whiteSpace: 'pre-wrap'
        }}
      >
        Enter content...
      </div>

      <div
        style={{
          whiteSpace: 'pre-wrap',
          backgroundColor: '#f7f7f7',
          padding: 10,
          borderRadius: 4,
          minHeight: 100,
          border: '1px solid #ddd',
          marginTop: 20
        }}
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      />
    </div>
  );
}
