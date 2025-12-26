
import React, { useState } from 'react';

interface Props {
  onLogin: (password: string) => void;
  isAdmin: boolean;
}

const AdminLogin: React.FC<Props> = ({ onLogin, isAdmin }) => {
  const [show, setShow] = useState(false);
  const [pass, setPass] = useState('');

  if (isAdmin) {
    return (
      <button 
        onClick={() => onLogin('')}
        className="fixed bottom-4 right-4 bg-red-500 text-white p-2 rounded-full shadow-lg hover:bg-red-600 transition-all z-50 text-xs"
      >
        Sair do Modo Admin
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {!show ? (
        <button 
          onClick={() => setShow(true)}
          className="bg-slate-200 text-slate-400 p-2 rounded-full hover:bg-slate-300 transition-all text-xs"
        >
          🔒
        </button>
      ) : (
        <div className="bg-white p-4 rounded-lg shadow-xl border border-slate-200 flex gap-2 animate-in slide-in-from-bottom-5">
          <input 
            type="password" 
            placeholder="Senha Admin"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            className="border p-2 rounded text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          <button 
            onClick={() => {
              onLogin(pass);
              setPass('');
              setShow(false);
            }}
            className="bg-orange-500 text-white px-4 py-2 rounded text-sm hover:bg-orange-600"
          >
            Entrar
          </button>
          <button onClick={() => setShow(false)} className="text-slate-400 px-2">✕</button>
        </div>
      )}
    </div>
  );
};

export default AdminLogin;
