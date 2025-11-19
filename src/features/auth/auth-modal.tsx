import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Auth } from '@supabase/auth-ui-react';
import { ThemeSupa } from '@supabase/auth-ui-shared';
import { useSupabaseClient } from '@supabase/auth-helpers-react';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { Sparkles } from 'lucide-react';

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

export function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
    const supabase = useSupabaseClient();
    const router = useRouter();

    useEffect(() => {
        const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
            if (event === 'SIGNED_IN') {
                onSuccess();
                onClose();
            }
        });

        return () => subscription.unsubscribe();
    }, [supabase, onSuccess, onClose]);

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[400px] bg-zinc-950/90 backdrop-blur-xl border-zinc-800 text-white p-0 overflow-hidden gap-0 shadow-2xl shadow-indigo-500/10">
                <div className="p-6 pb-0">
                    <div className="flex justify-center mb-6">
                        <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/25 ring-1 ring-white/10">
                            <Sparkles className="h-6 w-6 text-white" />
                        </div>
                    </div>

                    <DialogHeader className="space-y-2">
                        <DialogTitle className="text-center text-2xl font-bold tracking-tight">
                            Unlock Your Workspace
                        </DialogTitle>
                        <p className="text-center text-zinc-400 text-sm leading-relaxed px-2">
                            Sign in to save your transcription and access advanced AI features.
                        </p>
                    </DialogHeader>
                </div>

                <div className="p-6 pt-4">
                    <Auth
                        supabaseClient={supabase}
                        appearance={{
                            theme: ThemeSupa,
                            variables: {
                                default: {
                                    colors: {
                                        brand: '#4f46e5',
                                        brandAccent: '#4338ca',
                                        brandButtonText: 'white',
                                        defaultButtonBackground: '#27272a',
                                        defaultButtonBackgroundHover: '#3f3f46',
                                        inputBackground: '#18181b',
                                        inputText: 'white',
                                        inputBorder: '#27272a',
                                        inputBorderHover: '#3f3f46',
                                        inputBorderFocus: '#4f46e5',
                                    },
                                    radii: {
                                        borderRadiusButton: '0.5rem',
                                        inputBorderRadius: '0.5rem',
                                    },
                                    space: {
                                        inputPadding: '0.75rem',
                                        buttonPadding: '0.75rem',
                                    },
                                    fonts: {
                                        bodyFontFamily: 'inherit',
                                        buttonFontFamily: 'inherit',
                                    }
                                },
                            },
                            className: {
                                container: 'w-full gap-4',
                                button: 'w-full font-medium transition-all duration-200 shadow-sm',
                                input: 'w-full bg-zinc-900/50 border-zinc-800 focus:ring-2 focus:ring-indigo-500/20 transition-all',
                                label: 'text-xs font-medium text-zinc-500 uppercase tracking-wider mb-1.5 ml-0.5',
                                loader: 'text-indigo-500',
                                anchor: 'text-indigo-400 hover:text-indigo-300 transition-colors text-sm',
                                divider: 'bg-zinc-800',
                            },
                        }}
                        providers={['google', 'github']}
                        redirectTo={`${typeof window !== 'undefined' ? window.location.origin : ''}/workspace`}
                        onlyThirdPartyProviders={false}
                        socialLayout="horizontal"
                    />

                    <div className="mt-6 text-center">
                        <p className="text-[10px] text-zinc-600">
                            By continuing, you agree to our <a href="#" className="underline hover:text-zinc-400">Terms of Service</a> and <a href="#" className="underline hover:text-zinc-400">Privacy Policy</a>.
                        </p>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
