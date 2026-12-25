import { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import Layout from '../components/Layout';
import { User, Activity, CheckCircle2 } from 'lucide-react';

export default function Profile() {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({ total: 0, avgScore: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get('/analyses');
        const analyses = res.data;
        if (analyses.length > 0) {
          const totalScore = analyses.reduce((acc, curr) => acc + curr.qualityScore, 0);
          setStats({
            total: analyses.length,
            avgScore: Math.round(totalScore / analyses.length),
          });
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  const scoreColor =
    stats.avgScore >= 80
      ? 'text-[#22c55e]'
      : stats.avgScore >= 60
      ? 'text-[#eab308]'
      : 'text-[#ef4444]';

  return (
    <Layout>
      <div className="p-4 sm:p-6 md:p-8 max-w-4xl mx-auto">
        <header className="mb-8 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4">
          <div className="w-14 h-14 bg-[#1a1a1a] rounded-full flex items-center justify-center border border-[#404040] shrink-0">
            <User className="w-6 h-6 text-[#ffffff]" />
          </div>
          <div>
            <h1 className="text-[1.5rem] font-bold text-[#ffffff] mb-1 break-words">
              {user?.name}
            </h1>
            <p className="text-[#a3a3a3] text-[0.875rem] break-all">{user?.email}</p>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="surface-card p-6 flex flex-col items-center justify-center">
            <Activity className="w-6 h-6 text-[#ffffff] mb-3" />
            <div className="text-[2rem] font-mono font-bold text-[#ffffff] mb-1">
              {stats.total}
            </div>
            <div className="text-[#a3a3a3] text-[0.75rem] uppercase tracking-wider">
              Total Scans
            </div>
          </div>

          <div className="surface-card p-6 flex flex-col items-center justify-center">
            <CheckCircle2 className={`w-6 h-6 mb-3 ${scoreColor}`} />
            <div className={`text-[2rem] font-mono font-bold mb-1 ${scoreColor}`}>
              {stats.avgScore || '-'}
            </div>
            <div className="text-[#a3a3a3] text-[0.75rem] uppercase tracking-wider">
              Avg Quality Score
            </div>
          </div>
        </div>

        <div className="surface-card p-6">
          <h3 className="text-[1rem] font-bold text-[#ffffff] mb-3 pb-3 border-b border-[#262626]">
            Account Settings
          </h3>
          <p className="text-[#a3a3a3] text-[0.875rem] mb-4 leading-relaxed">
            This is a demo application. Account details modifications are currently locked by the
            administrator.
          </p>
          <div>
            <label className="block text-[#ffffff] text-[0.875rem] font-medium mb-1.5">
              User ID
            </label>
            <input
              type="text"
              disabled
              value={user?.id || ''}
              className="input-field font-mono text-[0.875rem] text-[#a3a3a3]"
            />
          </div>
        </div>
      </div>
    </Layout>
  );
}
