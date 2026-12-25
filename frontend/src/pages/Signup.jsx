import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Terminal, ArrowLeft } from 'lucide-react';

export default function Signup() {
  const { signup } = useContext(AuthContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signup(formData.name, formData.email, formData.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#000000] px-4 py-12">
      <div className="w-full max-w-md surface-modal p-6 sm:p-8">
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] border border-[#404040] flex items-center justify-center p-1.5 mb-4">
            <img src="/logo.svg" alt="CodeInsight" className="w-full h-full object-contain" />
          </div>
          <h1 className="text-[1.25rem] font-bold text-[#ffffff] mb-1">Create your account</h1>
          <p className="text-[0.875rem] text-[#a3a3a3]">Start analyzing JS, Python, and Java code.</p>
        </div>

        {error && (
          <div className="mb-5 p-3 border border-[#ef4444]/40 bg-[#ef4444]/10 text-[#ef4444] text-[0.875rem] rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[#ffffff] text-[0.875rem] font-medium mb-1.5">
              Full name <span className="text-[#22c55e]">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="Jane Doe"
              className="input-field"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-[#ffffff] text-[0.875rem] font-medium mb-1.5">
              Email address <span className="text-[#22c55e]">*</span>
            </label>
            <input
              type="email"
              required
              placeholder="you@example.com"
              className="input-field"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-[#ffffff] text-[0.875rem] font-medium mb-1.5">
              Password <span className="text-[#22c55e]">*</span>
            </label>
            <input
              type="password"
              required
              placeholder="••••••••"
              className="input-field"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>
          <button type="submit" className="btn-primary w-full py-2.5 mt-2">
            Get Started
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-[#262626] text-center text-[#a3a3a3] text-[0.875rem]">
          Already have an account?{' '}
          <Link to="/login" className="text-[#ffffff] font-medium hover:underline">
            Sign in
          </Link>
        </div>

        <div className="mt-3 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-[#a3a3a3] hover:text-[#ffffff] text-[0.75rem] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
