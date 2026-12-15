import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import PaperCard from '../../components/ui/PaperCard';
import PrimaryButton from '../../components/ui/PrimaryButton';
import { WaxSeal } from '../../components/decor';
import { Seals } from '../../assets';

export default function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!isSupabaseConfigured) {
      // Offline fallback — just go to dashboard
      navigate('/dashboard');
      return;
    }

    try {
      if (mode === 'signup') {
        const { error: signUpErr } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { name } },
        });
        if (signUpErr) throw signUpErr;
        navigate('/dashboard');
      } else {
        const { error: signInErr } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInErr) throw signInErr;
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F8F3EA] px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-lg"
      >
        <PaperCard className="text-center">
          <div className="mx-auto mb-6 flex justify-center">
            <WaxSeal src={Seals.seal2} width={70} height={70} rotate={-4} />
          </div>

          <p className="font-['Poppins'] text-[10px] uppercase tracking-[0.36em] text-[#A68B6C]">
            {mode === 'signup' ? 'begin' : 'welcome back'}
          </p>
          <h1 className="mt-3 font-['Playfair_Display'] text-4xl leading-tight text-[#3f2a1f] sm:text-5xl">
            {mode === 'signup' ? (
              <>A page waiting <span className="italic text-[#a85a5a]">for you</span>.</>
            ) : (
              <>Welcome <span className="italic text-[#a85a5a]">back</span>.</>
            )}
          </h1>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4 text-left">
            {mode === 'signup' && (
              <label className="block">
                <span className="mb-1.5 block font-['Poppins'] text-[10px] uppercase tracking-[0.28em] text-[#A68B6C]">
                  Your name
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="the name you'd like to be called"
                  className="w-full rounded-full border border-[#E6D8BD] bg-[#FDF8EE]/80 px-5 py-3 font-['Cormorant_Garamond'] text-lg text-[#3f2a1f] outline-none focus:border-[#C5A059]"
                />
              </label>
            )}

            <label className="block">
              <span className="mb-1.5 block font-['Poppins'] text-[10px] uppercase tracking-[0.28em] text-[#A68B6C]">
                Email
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                className="w-full rounded-full border border-[#E6D8BD] bg-[#FDF8EE]/80 px-5 py-3 font-['Cormorant_Garamond'] text-lg text-[#3f2a1f] outline-none focus:border-[#C5A059]"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block font-['Poppins'] text-[10px] uppercase tracking-[0.28em] text-[#A68B6C]">
                Password
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                placeholder="at least 6 characters"
                className="w-full rounded-full border border-[#E6D8BD] bg-[#FDF8EE]/80 px-5 py-3 font-['Cormorant_Garamond'] text-lg text-[#3f2a1f] outline-none focus:border-[#C5A059]"
              />
            </label>

            {error && (
              <p className="rounded-xl bg-[#8B3A3A]/10 px-4 py-2 font-['Poppins'] text-xs text-[#8B3A3A]">
                {error}
              </p>
            )}

            <div className="flex justify-center pt-2">
              <PrimaryButton type="submit" disabled={loading}>
                {loading ? 'Opening…' : mode === 'signup' ? 'Create my account' : 'Step inside'}
              </PrimaryButton>
            </div>
          </form>

          <button
            type="button"
            onClick={() => { setMode(mode === 'signup' ? 'signin' : 'signup'); setError(''); }}
            className="mt-6 font-['Cormorant_Garamond'] text-base italic text-[#6f4e37] underline-offset-4 hover:underline"
          >
            {mode === 'signup'
              ? 'Already have an account? Sign in'
              : 'New here? Create an account'}
          </button>
        </PaperCard>
      </motion.div>
    </div>
  );
}
