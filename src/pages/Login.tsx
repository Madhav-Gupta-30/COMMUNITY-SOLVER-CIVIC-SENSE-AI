import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Shield, Users, Building2, Key, ArrowRight, Mail, Lock } from 'lucide-react';

type Role = 'user' | 'admin' | 'department';

export const Login: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [role, setRole] = useState<Role>('user');
  const [email, setEmail] = useState('madhav@example.com');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState('');

  const demoCredentials = {
    user: {
      email: 'madhav@example.com',
      password: '123456',
      deptName: undefined,
    },
    admin: {
      email: 'admin@communityhero.com',
      password: 'admin123',
      deptName: undefined,
    },
    department: {
      email: 'road@communityhero.com',
      password: 'road123',
      deptName: 'Road Maintenance Department',
    },
  };

  const handleRoleChange = (selectedRole: Role) => {
    setRole(selectedRole);
    setEmail(demoCredentials[selectedRole].email);
    setPassword(demoCredentials[selectedRole].password);
    setError('');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    const selectedDemo = demoCredentials[role];

    if (email !== selectedDemo.email || password !== selectedDemo.password) {
      setError('Invalid demo credentials for selected role.');
      return;
    }

    login(email, role, selectedDemo.deptName);

    if (role === 'admin') {
      navigate('/admin/dashboard');
    } else if (role === 'department') {
      navigate('/department/dashboard');
    } else {
      navigate('/user/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-[#E9FFFF] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 bg-[#E9FFFF] rounded-3xl shadow-xl border border-[#09A1A1] overflow-hidden">

        <div className="bg-[#09A1A1] text-white p-8 md:p-10 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#e9ffff] border border-[#09A1A1] px-3 py-2 rounded-full mb-6 text-[#09A1A1]">
              <Shield className="w-5 h-5" />
              <span className="text-sm font-bold text-[#09A1A1]">Community Hero</span>
            </div>

            <h1 className="text-3xl md:text-4xl font-black leading-tight text-[#ffffff]">
              Login to your civic dashboard
            </h1>

            <p className="mt-4 text-[#ffffff] text-sm leading-relaxed">
              Report local problems, verify community issues, manage complaints, and track department progress.
            </p>
          </div>

          <div className="mt-8 bg-[#e9ffff] border border-[#09a1a1] rounded-2xl p-4 text-[#09a1a1]">
            <p className="font-bold mb-2">Demo Passwords</p>
            <p>User: 123456</p>
            <p>Admin: admin123</p>
            <p>Department: road123</p>
          </div>
        </div>

        <div className="p-8 md:p-10">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#09a1a1] text-[#e9ffff] mb-3">
              <Key className="w-6 h-6" />
            </div>

            <h2 className="text-2xl font-[#FFF7EF] text-[#09a1a1]">
              Sign in
            </h2>

            <p className="text text-[#09a1a1] mt-1">
              Choose your role and enter demo credentials.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-6">
            <button
              type="button"
              onClick={() => handleRoleChange('user')}
              className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition ${
                role === 'user'
                  ? 'bg-[#09a1a1] border-[#09a1a1] text-[#e9ffff]'
                  : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
              }`}
            >
              <Users className="w-5 h-5" />
              User
            </button>

            <button
              type="button"
              onClick={() => handleRoleChange('admin')}
              className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition ${
                role === 'admin'
                  ? 'bg-[#09a1a1] border-[#09a1a1] text-[#e9ffff]'
                  : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
              }`}
            >
              <Shield className="w-5 h-5" />
              Admin
            </button>

            <button
              type="button"
              onClick={() => handleRoleChange('department')}
              className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition ${
                role === 'department'
                  ? 'bg-[#09a1a1] border-[#09a1a1] text-[#e9ffff]'
                  : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
              }`}
            >
              <Building2 className="w-5 h-5" />
              Dept
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-[#09a1a1] mb-2">
                Email
              </label>

              <div className="relative">
                <Mail className="w-4 h-4 text-[#000000] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-[#09a1a1] rounded-xl outline-none focus:ring-2 focus:ring-[#09a1a1]
                  focus:border-[#09a1a1] text-sm"
                  placeholder="Enter email"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-[#09a1a1] mb-2">
                Password
              </label>

              <div className="relative">
                <Lock className="w-4 h-4 text-slate-black absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-[#09a1a1] rounded-xl outline-none focus:ring-2 focus:ring-[#09a1a1]
                  focus:border-[#09a1a1] text-sm"
                  placeholder="Enter password"
                />
              </div>
            </div>

            {error && (
              <div className="bg-[#FFDFBE] border border-[#FFDFBE] text-[#9E5000]text-sm font-semibold px-4 py-3 rounded-xl">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-[#09a1a1] text-[#ffffff] hover:bg-[#e9ffff] hover:text-[#09a1a1] font-black py-3 rounded-xl flex items-center justify-center gap-2 transition"
            >
              Login as {role}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-6 bg-[#09a1a1] border border-[#FFDFBE] rounded-xl p-4 text-xs text-[#fff7ef]">
            <p className="font-bold text-[#fff7ef] mb-1">Current selected demo:</p>
            <p>Email: {demoCredentials[role].email}</p>
            <p>Password: {demoCredentials[role].password}</p>
          </div>
        </div>
      </div>
    </div>
  );
};