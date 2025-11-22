import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/shared/ui/dialog';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import { createClient } from '@/lib/auth/client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Sparkles } from 'lucide-react';

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

/**
 * AuthModal - Placeholder component for authentication
 *
 * Note: The Supabase Auth UI components are ESM modules that conflict with
 * the current Next.js Pages Router setup. This is a simplified version.
 *
 * TODO: Implement proper Supabase Auth integration or migrate to App Router
 */
export function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
    const supabase = createClient();
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!supabase) return;
        const { data: { subscription } } = supabase.auth.onAuthStateChange((event: string) => {
            if (event === 'SIGNED_IN') {
                onSuccess();
                onClose();
            }
        });

        return () => subscription.unsubscribe();
    }, [supabase, onSuccess, onClose]);

    const handleSignIn = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // TODO: Implement actual sign-in logic
        setLoading(false);
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[400px] bg-background/90 backdrop-blur-xl border-border text-foreground p-0 overflow-hidden gap-0 shadow-2xl shadow-primary/10">
                <div className="p-6 pb-0">
                    <div className="flex justify-center mb-6">
                        <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/25 ring-1 ring-foreground/10">
                            <Sparkles className="h-6 w-6 text-primary-foreground" />
                        </div>
                    </div>

                    <DialogHeader className="space-y-2">
                        <DialogTitle className="text-center text-2xl font-bold tracking-tight">
                            Unlock Your Workspace
                        </DialogTitle>
                        <p className="text-center text-muted-foreground text-sm leading-relaxed px-2">
                            Sign in to save your transcription and access advanced AI features.
                        </p>
                    </DialogHeader>
                </div>

                <div className="p-6 pt-4">
                    <form onSubmit={handleSignIn} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-xs font-medium text-muted-foreground uppercase">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="your@email.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={loading}
                                className="bg-muted/50 border-border"
                            />
                        </div>
                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full"
                        >
                            {loading ? 'Signing in...' : 'Sign In'}
                        </Button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-[10px] text-muted-foreground/50">
                            By continuing, you agree to our <a href="#" className="underline hover:text-muted-foreground">Terms of Service</a> and <a href="#" className="underline hover:text-muted-foreground">Privacy Policy</a>.
                        </p>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
