import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { FileCode2, Trash2, ChevronRight, Search, Plus } from 'lucide-react';

export default function Dashboard() {
  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalyses();
  }, []);

  const fetchAnalyses = async () => {
    try {
      const res = await axios.get('/analyses');
      setAnalyses(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteAnalysis = async (id) => {
    if (!window.confirm('Are you sure you want to delete this analysis?')) return;
    try {
      await axios.delete(`/analyses/${id}`);
      setAnalyses(analyses.filter((a) => a._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const getScoreBadge = (score) => {
    if (score >= 90) return 'text-[#22c55e] border-[#22c55e] bg-transparent';
    if (score >= 70) return 'text-[#eab308] border-[#eab308] bg-transparent';
    return 'text-[#ef4444] border-[#ef4444] bg-transparent';
  };

  return (
    <Layout>
      <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-[1.75rem] sm:text-[2rem] font-bold tracking-[-0.02em] text-[#ffffff] mb-1">
              Analysis History
            </h1>
            <p className="text-[1rem] text-[#a3a3a3]">
              Review past diagnostic scans and quality scores across your codebase.
            </p>
          </div>
          <Link to="/upload" className="btn-primary w-full sm:w-auto">
            <Plus className="w-4 h-4" />
            New Scan
          </Link>
        </header>

        {loading ? (
          <div className="surface-card p-10 text-center text-[#a3a3a3] text-[1rem]">
            Loading analysis history...
          </div>
        ) : analyses.length === 0 ? (
          <div className="surface-card border-dashed p-10 sm:p-14 text-center">
            <div className="w-12 h-12 rounded-xl bg-[#242424] border border-[#404040] flex items-center justify-center mx-auto mb-4">
              <Search className="w-5 h-5 text-[#a3a3a3]" />
            </div>
            <h3 className="text-[1.125rem] font-bold text-[#ffffff] mb-1.5">No scans yet</h3>
            <p className="text-[#a3a3a3] text-[1rem] mb-6">
              Run your first static analysis to inspect quality, complexity, and security issues.
            </p>
            <Link to="/upload" className="btn-primary">
              Start First Scan
            </Link>
          </div>
        ) : (
          <div className="surface-card overflow-hidden">
            {/* Mobile View: Cards */}
            <div className="md:hidden divide-y divide-[#262626]">
              {analyses.map((analysis) => (
                <div
                  key={analysis._id}
                  className="p-4 space-y-3 hover:bg-[#242424] transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      to={`/results/${analysis._id}`}
                      className="font-mono text-[0.875rem] text-[#ffffff] font-medium flex items-center gap-2 break-all"
                    >
                      <FileCode2 className="w-4 h-4 text-[#a3a3a3] shrink-0" />
                      <span>{analysis.filename}</span>
                    </Link>
                    <span
                      className={`font-mono text-[0.75rem] shrink-0 px-2.5 py-0.5 rounded-full border ${getScoreBadge(
                        analysis.qualityScore
                      )}`}
                    >
                      {analysis.qualityScore}/100
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[0.75rem] text-[#a3a3a3]">
                    <span className="px-2 py-0.5 bg-[#000000] border border-[#262626] rounded text-[#ffffff]">
                      {analysis.language}
                    </span>
                    <span>
                      {new Date(analysis.date).toLocaleDateString()}{' '}
                      {new Date(analysis.date).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#262626]">
                    <Link
                      to={`/results/${analysis._id}`}
                      className="text-[#22c55e] hover:underline text-[0.875rem] font-medium flex items-center gap-1"
                    >
                      View Report <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      onClick={() => deleteAnalysis(analysis._id)}
                      className="text-[#a3a3a3] hover:text-[#ef4444] p-1 transition-colors flex items-center gap-1 text-[0.75rem]"
                      title="Delete Analysis"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop View: Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-[#000000] border-b border-[#262626] text-[0.75rem] font-medium text-[#a3a3a3] uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-3.5 font-medium">Filename</th>
                    <th className="px-5 py-3.5 font-medium">Language</th>
                    <th className="px-5 py-3.5 font-medium">Date</th>
                    <th className="px-5 py-3.5 font-medium">Score</th>
                    <th className="px-5 py-3.5 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#262626] text-[0.875rem]">
                  {analyses.map((analysis) => (
                    <tr key={analysis._id} className="hover:bg-[#242424] transition-colors group">
                      <td className="px-5 py-4 font-mono">
                        <Link
                          to={`/results/${analysis._id}`}
                          className="text-[#ffffff] flex items-center gap-2.5"
                        >
                          <FileCode2 className="w-4 h-4 text-[#a3a3a3] group-hover:text-[#ffffff] shrink-0" />
                          <span className="truncate max-w-[280px]">{analysis.filename}</span>
                        </Link>
                      </td>
                      <td className="px-5 py-4">
                        <span className="px-2.5 py-0.5 bg-[#000000] border border-[#262626] rounded text-[0.75rem] text-[#ffffff]">
                          {analysis.language}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-[#a3a3a3] whitespace-nowrap">
                        {new Date(analysis.date).toLocaleDateString()}{' '}
                        {new Date(analysis.date).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`font-mono text-[0.75rem] px-2.5 py-0.5 rounded-full border ${getScoreBadge(
                            analysis.qualityScore
                          )}`}
                        >
                          {analysis.qualityScore}/100
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            to={`/results/${analysis._id}`}
                            className="text-[#a3a3a3] hover:text-[#ffffff] transition-colors p-1.5 rounded-lg"
                            title="View Report"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </Link>
                          <button
                            onClick={() => deleteAnalysis(analysis._id)}
                            className="text-[#a3a3a3] hover:text-[#ef4444] transition-colors p-1.5 rounded-lg"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
