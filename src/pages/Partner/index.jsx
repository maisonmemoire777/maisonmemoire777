import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import PaperCard from '../../components/ui/PaperCard';
import PrimaryButton from '../../components/ui/PrimaryButton';
import Divider from '../../components/ui/Divider';
import { PressedFlower, CoffeeStain, WaxSeal } from '../../components/decor';
import FloatingDust from '../../components/home/FloatingDust';
import { PressedFlowers, Coffee, Seals, Envelopes } from '../../assets';

function useInviteCode() {
  const [code, setCode] = useState(null);
  const [loading, setLoading] = useState(true);

  const generate = async () => {
    if (!isSupabaseConfigured) { setLoading(false); return; }
    setLoading(true);
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) { setLoading(false); return; }

    // Reuse existing pending link if one exists
    const { data: existing } = await supabase
      .from('partner_links')
      .select('*')
      .eq('owner_id', userData.user.id)
      .eq('status', 'pending')
      .maybeSingle();

    if (existing) { setCode(existing.invite_code); setLoading(false); return; }

    const newCode = Math.random().toString(36).slice(2, 10).toUpperCase();
    const { data, error } = await supabase
      .from('partner_links')
      .insert({ owner_id: userData.user.id, invite_code: newCode, status: 'pending' })
      .select()
      .single();

    if (!error) setCode(data.invite_code);
    setLoading(false);
  };

  useEffect(() => { generate(); }, []);
  return { code, loading, regenerate: generate };
}

function Partner() {
  const { code, loading, regenerate } = useInviteCode();
  const [enterCode, setEnterCode] = useState('');
  const [redeemStatus, setRedeemStatus] = useState('');
  const [redeeming, setRedeeming] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleRedeem = async (e) => {
    e.preventDefault();
    const normalized = enterCode.trim().toUpperCase();
    if (!normalized || redeeming) return;
    setRedeeming(true);
    setRedeemStatus('');

    if (!isSupabaseConfigured) {
      setRedeemStatus('Invites need an account — sign in first, then try again.');
      setRedeeming(false);
      return;
    }

    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) {
      setRedeemStatus('Sign in first, then enter your code.');
      setRedeeming(false);
      return;
    }

    const { data, error } = await supabase
      .from('partner_links')
      .update({ partner_id: userData.user.id, status: 'accepted', accepted_at: new Date().toISOString() })
      .eq('invite_code', normalized)
      .eq('status', 'pending')
      .select();

    setRedeeming(false);
    if (error) {
      setRedeemStatus(`Something went wrong: ${error.message}`);
    } else if (!data || data.length === 0) {
      setRedeemStatus('That code doesn’t match an open invitation. Check the spelling and try again.');
    } else {
      setRedeemStatus('Linked. Welcome — the box is open to you now.');
      setEnterCode('');
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#F8F3EA] px-4 py-16">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[820px] w-[820px] -translate-x-1/2 rounded-full bg-[#f7e4c9] opacity-50 blur-[160px]" />
      </div>
      <FloatingDust />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <PressedFlower src={PressedFlowers.pressed2} top="60px" left="-20px" width={130} rotate={-14} opacity={0.65} zIndex={2} />
        <PressedFlower src={PressedFlowers.pressed5} top="100px" right="-16px" width={110} rotate={16} opacity={0.7} zIndex={2} />
        <CoffeeStain src={Coffee.stain3} bottom="80px" left="20px" width={150} rotate={-10} opacity={0.05} zIndex={1} />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-2xl pt-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <PaperCard className="relative text-center">
            <div className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2">
              <img
                src={Envelopes.envelope3}
                alt=""
                className="h-32 w-32 object-contain drop-shadow-lg"
              />
            </div>

            <div className="mt-10">
              <p className="font-['Poppins'] text-[10px] uppercase tracking-[0.34em] text-[#A68B6C]">
                not yet
              </p>
              <h1 className="mt-3 font-['Playfair_Display'] text-4xl leading-tight text-[#3f2a1f] sm:text-5xl">
                Someone is on <br />
                <span className="italic text-[#a85a5a]">their way</span>.
              </h1>
              <p className="mx-auto mt-6 max-w-md text-lg italic leading-relaxed text-[#6f4e37]">
                I don't know their name yet. I don't know the sound of their laugh. But I'm keeping a seat open, and a page warm, until they arrive.
              </p>
            </div>

            <Divider className="my-8" />

            <div className="space-y-6 text-left">
              <div>
                <p className="font-['Poppins'] text-[10px] uppercase tracking-[0.28em] text-[#A68B6C]">
                  what I promise
                </p>
                <p className="mt-2 font-['Cormorant_Garamond'] text-lg leading-relaxed text-[#4a3428]">
                  To leave the small things for them. The song stuck in my head, the sky I couldn't stop staring at, the coffee that tasted like rain.
                </p>
              </div>
              <div>
                <p className="font-['Poppins'] text-[10px] uppercase tracking-[0.28em] text-[#A68B6C]">
                  what I'm keeping
                </p>
                <p className="mt-2 font-['Cormorant_Garamond'] text-lg leading-relaxed text-[#4a3428]">
                  A drawer of letters, a box of pressed flowers, one page in every journal that says <em>for you, someday</em>.
                </p>
              </div>
            </div>

            <Divider className="my-8" />

            <div className="text-left">
              <p className="font-['Poppins'] text-[10px] uppercase tracking-[0.28em] text-[#A68B6C]">
                your invitation
              </p>

              {!isSupabaseConfigured ? (
                <p className="mt-3 font-['Cormorant_Garamond'] text-lg italic text-[#6f4e37]">
                  Invites wake up once Supabase is connected.
                </p>
              ) : loading ? (
                <p className="mt-3 font-['Cormorant_Garamond'] text-lg italic text-[#6f4e37]">
                  Preparing your invitation…
                </p>
              ) : code ? (
                <div className="mt-3">
                  <div className="flex items-center justify-center gap-3 rounded-2xl border border-dashed border-[#C5A059]/70 bg-[#FDF8EE]/80 px-5 py-4">
                    <span className="select-all font-['Poppins'] text-xl font-semibold tracking-[0.35em] text-[#3f2a1f]">
                      {code}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="shrink-0 rounded-full border border-[#E6D8BD] bg-white/70 px-3 py-1 font-['Poppins'] text-[10px] uppercase tracking-widest text-[#6f4e37] transition-colors hover:border-[#C5A059]"
                    >
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <p className="mt-3 text-center font-['Cormorant_Garamond'] text-base italic text-[#6f4e37]">
                    Share this code with them. When they enter it below, the box opens to you both.
                  </p>
                  <div className="mt-3 text-center">
                    <button
                      type="button"
                      onClick={regenerate}
                      className="font-['Poppins'] text-[10px] uppercase tracking-widest text-[#A68B6C] underline-offset-4 hover:underline"
                    >
                      Make a new code instead
                    </button>
                  </div>
                </div>
              ) : (
                <p className="mt-3 font-['Cormorant_Garamond'] text-lg italic text-[#6f4e37]">
                  Sign in to create your invitation code.
                </p>
              )}

              <Divider className="my-6" />

              <p className="font-['Poppins'] text-[10px] uppercase tracking-[0.28em] text-[#A68B6C]">
                have a code?
              </p>
              <form onSubmit={handleRedeem} className="mt-3">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <input
                    type="text"
                    value={enterCode}
                    onChange={(e) => setEnterCode(e.target.value)}
                    placeholder="Enter your invitation code"
                    autoCapitalize="characters"
                    autoCorrect="off"
                    className="w-full flex-1 rounded-full border border-[#E6D8BD] bg-[#FDF8EE]/80 px-5 py-3 text-center font-['Poppins'] text-sm font-semibold uppercase tracking-[0.3em] text-[#3f2a1f] outline-none focus:border-[#C5A059] sm:text-left"
                  />
                  <PrimaryButton type="submit" disabled={redeeming}>
                    {redeeming ? 'Joining…' : 'Join the box'}
                  </PrimaryButton>
                </div>
                {redeemStatus && (
                  <p className="mt-3 text-center font-['Cormorant_Garamond'] text-base italic text-[#6f4e37]">
                    {redeemStatus}
                  </p>
                )}
              </form>
            </div>

            <div className="pointer-events-none absolute bottom-6 right-6 opacity-90">
              <WaxSeal src={Seals.seal3} width={48} height={48} rotate={-8} />
            </div>
          </PaperCard>
        </motion.div>
      </div>
    </div>
  );
}

export default Partner;
