import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Layout from '../components/Layout';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, ShieldAlert, AlertTriangle, Download, ArrowLeft } from 'lucide-react';
import html2canvas from 'html2canvas';

export default function Results() {
  const { id } = useParams();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    fetchResult();
  }, [id]);

  const fetchResult = async () => {
    try {
      const res = await axios.get(`/analyses/${id}`);
      setResult(res.data);
    } catch (err) {
      setError('Failed to load analysis results.');
    } finally {
      setLoading(false);
    }
  };

  const handleExportPDF = async () => {
    setExporting(true);
    try {
      const element = document.getElementById('report-content');
      const canvas = await html2canvas(element, { scale: 1 });
      const chartImage = canvas.toDataURL('image/png');

      const response = await axios.post(
        `/analyses/${id}/pdf`,
        { chartImage },
        { responseType: 'blob' }
      );

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `Analysis_${result.filename}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
    } catch (err) {
      console.error('Export failed:', err);
      alert('Failed to generate PDF.');
    } finally {
      setExporting(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 90) return '#22c55e';
    if (score >= 70) return '#eab308';
    return '#ef4444';
  };

  if (loading) {
    return (
      <Layout>
        <div className="p-8 text-[#a3a3a3] text-[1rem]">Loading diagnostics...</div>
      </Layout>
    );
  }
  if (error) {
    return (
      <Layout>
        <div className="p-8 text-[#ef4444] text-[1rem]">{error}</div>
      </Layout>
    );
  }
  if (!result) {
    return (
      <Layout>
        <div className="p-8 text-[#ffffff] text-[1rem]">No data</div>
      </Layout>
    );
  }

  const severityCounts = { Critical: 0, High: 0, Medium: 0, Low: 0, Info: 0 };
  const categoryCounts = {};

  result.issues.forEach((issue) => {
    if (severityCounts[issue.severity] !== undefined) {
      severityCounts[issue.severity]++;
    } else {
      severityCounts[issue.severity] = 1;
    }
    const cat = issue.category || 'Other';
    categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
  });

  const severityData = [
    { name: 'Critical', value: severityCounts.Critical, color: '#ef4444' },
    { name: 'High', value: severityCounts.High, color: '#f97316' },
    { name: 'Medium', value: severityCounts.Medium, color: '#eab308' },
    { name: 'Low', value: severityCounts.Low, color: '#22c55e' },
    { name: 'Info', value: severityCounts.Info, color: '#a3a3a3' },
  ].filter((item) => item.value > 0);

  const categoryData = Object.keys(categoryCounts).map((key) => ({
    name: key,
    value: categoryCounts[key],
  }));

  const COLORS = ['#22c55e', '#eab308', '#ef4444', '#ffffff', '#a3a3a3', '#404040'];

  const getSeverityBadge = (severity) => {
    if (severity === 'Critical') return 'border-[#ef4444]/40 text-[#ef4444] bg-[#ef4444]/10';
    if (severity === 'High') return 'border-[#f97316]/40 text-[#f97316] bg-[#f97316]/10';
    if (severity === 'Medium') return 'border-[#eab308]/40 text-[#eab308] bg-[#eab308]/10';
    if (severity === 'Low') return 'border-[#22c55e]/40 text-[#22c55e] bg-[#22c55e]/10';
    return 'border-[#404040] text-[#a3a3a3] bg-[#000000]';
  };

  return (
    <Layout>
      <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto pb-24" id="report-content">
        <header className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <Link
              to="/dashboard"
              className="text-[#a3a3a3] hover:text-[#ffffff] inline-flex items-center gap-1.5 mb-2.5 text-[0.875rem] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
            </Link>
            <h1 className="text-[1.5rem] sm:text-[1.75rem] font-mono font-bold text-[#ffffff] mb-1 break-all sm:break-normal">
              {result.filename}
            </h1>
            <p className="text-[#a3a3a3] text-[0.875rem]">
              Analyzed on {new Date(result.date).toLocaleString()} •{' '}
              <span className="text-[#ffffff]">{result.language}</span>
            </p>
          </div>
          <button
            onClick={handleExportPDF}
            disabled={exporting}
            className="btn-primary w-full sm:w-auto"
          >
            <Download className="w-4 h-4" />
            {exporting ? 'Generating...' : 'Export PDF'}
          </button>
        </header>

        {/* Top Metrics Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="col-span-1 surface-card p-6 flex flex-col items-center justify-center">
            <h3 className="text-[0.75rem] font-medium text-[#a3a3a3] mb-4 uppercase tracking-wider">
              Quality Score
            </h3>
            <div
              className="w-28 h-28 flex items-center justify-center rounded-full border-4"
              style={{ borderColor: getScoreColor(result.qualityScore) }}
            >
              <span
                className="font-mono text-[2rem] font-bold"
                style={{ color: getScoreColor(result.qualityScore) }}
              >
                {result.qualityScore}
              </span>
            </div>
          </div>

          <div className="col-span-1 md:col-span-3 surface-card p-4 sm:p-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-4 bg-[#000000] border border-[#262626] rounded-lg">
              <div className="text-[#a3a3a3] text-[0.75rem] mb-1">Total Issues</div>
              <div className="text-[1.5rem] font-mono font-bold text-[#ffffff]">
                {result.issues.length}
              </div>
            </div>
            <div className="p-4 bg-[#000000] border border-[#262626] rounded-lg">
              <div className="text-[#a3a3a3] text-[0.75rem] mb-1">Complexity</div>
              <div className="text-[1.5rem] font-mono font-bold text-[#ffffff]">
                {result.metrics.cyclomaticComplexity || 0}
              </div>
            </div>
            <div className="p-4 bg-[#000000] border border-[#262626] rounded-lg">
              <div className="text-[#a3a3a3] text-[0.75rem] mb-1">Lines of Code</div>
              <div className="text-[1.5rem] font-mono font-bold text-[#ffffff]">
                {result.metrics.loc}
              </div>
            </div>
            <div className="p-4 bg-[#000000] border border-[#262626] rounded-lg">
              <div className="text-[#a3a3a3] text-[0.75rem] mb-1">Classes / Funcs</div>
              <div className="text-[1.25rem] font-mono font-bold text-[#ffffff]">
                {result.metrics.numClasses || 0} / {result.metrics.numFunctions || 0}
              </div>
            </div>
            <div className="p-4 bg-[#000000] border border-[#262626] rounded-lg">
              <div className="text-[#a3a3a3] text-[0.75rem] mb-1">Comment Lines</div>
              <div className="text-[1.5rem] font-mono font-bold text-[#ffffff]">
                {result.metrics.commentLines || 0}
              </div>
            </div>
            <div className="p-4 bg-[#000000] border border-[#262626] rounded-lg">
              <div className="text-[#a3a3a3] text-[0.75rem] mb-1">Comment Ratio</div>
              <div className="text-[1.5rem] font-mono font-bold text-[#ffffff]">
                {Math.round(result.metrics.commentRatio || 0)}%
              </div>
            </div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="surface-card p-5 sm:p-6">
            <h3 className="text-[0.75rem] font-medium text-[#a3a3a3] mb-5 uppercase tracking-wider">
              Issues by Severity
            </h3>
            <div className="h-56 sm:h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={severityData}>
                  <XAxis
                    dataKey="name"
                    stroke="#a3a3a3"
                    tick={{ fontFamily: 'Inter, sans-serif', fontSize: 12 }}
                  />
                  <Tooltip
                    cursor={{ fill: '#242424' }}
                    contentStyle={{
                      backgroundColor: '#1a1a1a',
                      borderColor: '#404040',
                      color: '#ffffff',
                      borderRadius: '8px',
                      fontSize: 12,
                    }}
                  />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {severityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="surface-card p-5 sm:p-6">
            <h3 className="text-[0.75rem] font-medium text-[#a3a3a3] mb-5 uppercase tracking-wider">
              Issue Breakdown
            </h3>
            <div className="h-56 sm:h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={72}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1a1a1a',
                      borderColor: '#404040',
                      color: '#ffffff',
                      borderRadius: '8px',
                      fontSize: 12,
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Issues List & Table */}
        <div className="surface-card overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#262626] bg-[#000000] flex items-center justify-between">
            <h3 className="text-[0.875rem] font-medium text-[#ffffff]">Detected Anomalies</h3>
            <span className="font-mono text-[0.75rem] text-[#a3a3a3]">
              {result.issues.length} {result.issues.length === 1 ? 'issue' : 'issues'}
            </span>
          </div>

          {result.issues.length === 0 ? (
            <div className="p-10 text-center text-[#22c55e] text-[1rem]">
              Scan completed. 0 anomalies detected.
            </div>
          ) : (
            <>
              {/* Mobile View */}
              <div className="md:hidden divide-y divide-[#262626]">
                {result.issues.map((issue, idx) => (
                  <div key={idx} className="p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2 py-0.5 bg-[#000000] border border-[#262626] rounded text-[0.75rem] font-mono text-[#a3a3a3]">
                        Line {issue.line}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 border rounded-full text-[0.75rem] flex items-center w-fit gap-1 ${getSeverityBadge(
                          issue.severity
                        )}`}
                      >
                        {(issue.severity === 'Critical' || issue.severity === 'High') && (
                          <ShieldAlert className="w-3 h-3" />
                        )}
                        {(issue.severity === 'Medium' || issue.severity === 'Low') && (
                          <AlertTriangle className="w-3 h-3" />
                        )}
                        {issue.severity === 'Info' && <Activity className="w-3 h-3" />}
                        {issue.severity}
                      </span>
                    </div>

                    <div className="text-[0.875rem]">
                      <span className="text-[#ffffff] font-medium">
                        {issue.category || 'Code Smell'}
                      </span>
                      <span className="text-[#a3a3a3] font-mono text-[0.75rem] ml-2">
                        ({issue.rule || issue.type})
                      </span>
                    </div>

                    <div className="text-[0.875rem] text-[#a3a3a3] leading-relaxed">
                      {issue.message}
                    </div>

                    {issue.suggestion && (
                      <div className="text-[0.75rem] text-[#a3a3a3] bg-[#000000] p-2.5 rounded-lg border border-[#262626] font-mono break-words">
                        Fix: <span className="text-[#ffffff]">{issue.suggestion}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Desktop View */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-[#000000] border-b border-[#262626] text-[0.75rem] font-medium text-[#a3a3a3] uppercase tracking-wider">
                    <tr>
                      <th className="px-5 py-3.5 font-medium">Line</th>
                      <th className="px-5 py-3.5 font-medium">Severity</th>
                      <th className="px-5 py-3.5 font-medium">Category & Rule</th>
                      <th className="px-5 py-3.5 font-medium">Details & Fix</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#262626] text-[0.875rem]">
                    {result.issues.map((issue, idx) => (
                      <tr key={idx} className="hover:bg-[#242424] transition-colors">
                        <td className="px-5 py-4 font-mono text-[0.875rem] text-[#a3a3a3] whitespace-nowrap">
                          {issue.line}
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap">
                          <span
                            className={`px-2.5 py-0.5 border rounded-full text-[0.75rem] flex items-center w-fit gap-1 ${getSeverityBadge(
                              issue.severity
                            )}`}
                          >
                            {(issue.severity === 'Critical' || issue.severity === 'High') && (
                              <ShieldAlert className="w-3 h-3" />
                            )}
                            {(issue.severity === 'Medium' || issue.severity === 'Low') && (
                              <AlertTriangle className="w-3 h-3" />
                            )}
                            {issue.severity === 'Info' && <Activity className="w-3 h-3" />}
                            {issue.severity}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <div className="text-[#ffffff] font-medium">
                            {issue.category || 'Code Smell'}
                          </div>
                          <div className="text-[0.75rem] font-mono text-[#a3a3a3] mt-0.5">
                            {issue.rule || issue.type}
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <div className="text-[#ffffff]">{issue.message}</div>
                          {issue.suggestion && (
                            <div className="text-[0.75rem] text-[#a3a3a3] bg-[#000000] px-3 py-2 rounded-lg border border-[#262626] mt-2 font-mono">
                              Fix: <span className="text-[#ffffff]">{issue.suggestion}</span>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
}
