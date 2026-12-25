import { useState, useRef } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import Editor from '@monaco-editor/react';
import { UploadCloud, Code, FileCode2, Activity } from 'lucide-react';

export default function UploadCode() {
  const [activeTab, setActiveTab] = useState('paste');
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('JavaScript');
  const [file, setFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const editorRef = useRef(null);

  const handleEditorChange = (value) => {
    setCode(value);
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    if (selectedFile.size > 2 * 1024 * 1024) {
      setError('File size must be under 2MB.');
      return;
    }

    const ext = selectedFile.name.split('.').pop();
    if (!['js', 'py', 'java'].includes(ext)) {
      setError('Only .js, .py, and .java files are supported.');
      return;
    }

    setFile(selectedFile);
    setError('');

    if (ext === 'js') setLanguage('JavaScript');
    else if (ext === 'py') setLanguage('Python');
    else if (ext === 'java') setLanguage('Java');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsAnalyzing(true);
    setError('');

    try {
      const formData = new FormData();
      if (activeTab === 'upload') {
        if (!file) throw new Error('Please select a file.');
        formData.append('file', file);
      } else {
        if (!code.trim()) throw new Error('Please enter some code.');
        formData.append('code', code);
        formData.append('language', language);
        formData.append(
          'filename',
          `pasted_code.${language === 'Python' ? 'py' : language === 'Java' ? 'java' : 'js'}`
        );
      }

      const res = await axios.post('/analyze', formData, {
        headers: {
          'Content-Type': activeTab === 'upload' ? 'multipart/form-data' : 'application/json',
        },
      });

      setTimeout(() => {
        navigate(`/results/${res.data._id}`);
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Analysis failed');
      setIsAnalyzing(false);
    }
  };

  return (
    <Layout>
      <div className="p-4 sm:p-6 md:p-8 max-w-5xl mx-auto">
        <header className="mb-8">
          <h1 className="text-[1.75rem] sm:text-[2rem] font-bold tracking-[-0.02em] text-[#ffffff] mb-1">
            New Scan
          </h1>
          <p className="text-[1rem] text-[#a3a3a3]">
            Paste source code or upload a file for static analysis.
          </p>
        </header>

        {error && (
          <div className="mb-6 p-3.5 border border-[#ef4444]/40 bg-[#ef4444]/10 text-[#ef4444] text-[0.875rem] rounded-lg">
            {error}
          </div>
        )}

        <div className="inline-flex items-center gap-1 p-1 bg-[#1a1a1a] border border-[#262626] rounded-full mb-6">
          <button
            type="button"
            onClick={() => setActiveTab('paste')}
            className={`px-4 py-1.5 text-[0.875rem] font-medium transition-colors flex items-center gap-2 rounded-full ${
              activeTab === 'paste'
                ? 'bg-[#ffffff] text-[#000000]'
                : 'text-[#a3a3a3] hover:text-[#ffffff]'
            }`}
          >
            <Code className="w-4 h-4" /> Raw Code
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('upload')}
            className={`px-4 py-1.5 text-[0.875rem] font-medium transition-colors flex items-center gap-2 rounded-full ${
              activeTab === 'upload'
                ? 'bg-[#ffffff] text-[#000000]'
                : 'text-[#a3a3a3] hover:text-[#ffffff]'
            }`}
          >
            <UploadCloud className="w-4 h-4" /> File Upload
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className={`relative ${isAnalyzing ? 'opacity-80' : ''}`}>
            {isAnalyzing && (
              <div className="absolute inset-0 z-20 pointer-events-none flex flex-col justify-center items-center bg-[#000000]/80 backdrop-blur-sm p-4 text-center rounded-xl">
                <div className="scanner-line" />
                <Activity className="w-10 h-10 text-[#22c55e] animate-pulse mb-3" />
                <span className="text-[#22c55e] font-mono font-medium tracking-wider uppercase text-[0.875rem]">
                  Executing Scan...
                </span>
              </div>
            )}

            {activeTab === 'paste' ? (
              <div className="surface-card overflow-hidden">
                <div className="bg-[#000000] px-4 py-2.5 border-b border-[#262626] flex justify-between items-center">
                  <span className="font-mono text-[0.75rem] text-[#a3a3a3] uppercase tracking-wider">
                    Editor
                  </span>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="bg-[#1a1a1a] border border-[#404040] text-[#ffffff] font-mono text-[0.75rem] px-3 py-1 outline-none rounded-lg"
                    disabled={isAnalyzing}
                  >
                    <option value="JavaScript">JavaScript</option>
                    <option value="Python">Python</option>
                    <option value="Java">Java</option>
                  </select>
                </div>
                <div className="w-full">
                  <Editor
                    height="400px"
                    className="sm:h-[460px]"
                    language={language.toLowerCase()}
                    theme="vs-dark"
                    value={code}
                    onChange={handleEditorChange}
                    options={{
                      minimap: { enabled: false },
                      fontSize: 13,
                      fontFamily: '"JetBrains Mono", monospace',
                      wordWrap: 'on',
                      lineNumbersMinChars: 3,
                      automaticLayout: true,
                      readOnly: isAnalyzing,
                    }}
                    onMount={(editor) => {
                      editorRef.current = editor;
                    }}
                  />
                </div>
              </div>
            ) : (
              <div className="surface-card border-dashed border-[#404040] p-8 sm:p-14 text-center hover:bg-[#242424] transition-colors">
                <input
                  type="file"
                  id="file-upload"
                  className="hidden"
                  onChange={handleFileChange}
                  accept=".js,.py,.java"
                  disabled={isAnalyzing}
                />
                <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center">
                  <div className="w-12 h-12 rounded-xl bg-[#000000] border border-[#404040] flex items-center justify-center mb-4">
                    <FileCode2
                      className={`w-6 h-6 ${file ? 'text-[#22c55e]' : 'text-[#a3a3a3]'}`}
                    />
                  </div>
                  <span className="font-mono text-[1rem] text-[#ffffff] mb-1.5 break-all px-2">
                    {file ? file.name : 'Select a file to scan'}
                  </span>
                  <span className="text-[#a3a3a3] text-[0.875rem]">
                    Supported: .js, .py, .java (Max 2MB)
                  </span>
                </label>
              </div>
            )}
          </div>

          <div className="flex justify-stretch sm:justify-end">
            <button
              type="submit"
              disabled={isAnalyzing}
              className="btn-primary w-full sm:w-auto px-7 py-3"
            >
              <Activity className="w-4 h-4" />
              {isAnalyzing ? 'Scanning...' : 'Analyze Code'}
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
}
