
'use client';

import React, { useState } from 'react';
import { useAuth } from '@/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { LogIn, UserPlus, Chrome } from 'lucide-react';

interface AuthDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AuthDialog({ isOpen, onOpenChange }: AuthDialogProps) {
  const auth = useAuth();
  const { toast } = useToast();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;
    setLoading(true);

    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password);
        toast({ title: "Protocol Initiated", description: "Identity node created in NEBULA network." });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        toast({ title: "Link Established", description: "Terminal session synchronized." });
      }
      onOpenChange(false);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Link Failure",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    if (!auth) return;
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      toast({ title: "Authorized", description: "Identity verified via Google OAuth." });
      onOpenChange(false);
    } catch (error: any) {
      toast({ variant: "destructive", title: "OAuth Failure", description: error.message });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[400px] bg-card/95 backdrop-blur-xl border-white/10 shadow-2xl">
        <DialogHeader>
          <DialogTitle className="font-headline tracking-[0.2em] uppercase text-accent text-center">
            {isSignUp ? 'CREATE_IDENTITY' : 'LINK_TERMINAL'}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground uppercase text-[10px] text-center tracking-widest pt-2">
            {isSignUp ? 'Initialize your synthetic alpha profile' : 'Enter decryption key for terminal access'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleAuth} className="space-y-4 pt-4">
          <div className="space-y-2">
            <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-tighter">Identity Vector (Email)</Label>
            <Input 
              type="email" 
              placeholder="analyst@nebula.markets" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-background/50 border-white/10 font-mono text-xs h-11"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-tighter">Decryption Key (Password)</Label>
            <Input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="bg-background/50 border-white/10 font-mono text-xs h-11"
            />
          </div>
          
          <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-headline uppercase text-xs h-11 glow-indigo" disabled={loading}>
            {loading ? 'SYNCHRONIZING...' : (isSignUp ? 'Initialize Node' : 'Establish Link')}
          </Button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-white/10" /></div>
          <div className="relative flex justify-center text-[8px] uppercase tracking-[0.3em]"><span className="bg-card px-3 text-muted-foreground">OR_CONNECT_VIA</span></div>
        </div>

        <Button 
          variant="outline" 
          className="w-full border-white/10 hover:bg-white/5 text-[10px] uppercase font-headline h-11 tracking-widest" 
          onClick={handleGoogleSignIn}
        >
          <Chrome className="w-4 h-4 mr-2 text-accent" /> Google_Gateway
        </Button>

        <div className="text-center pt-6 border-t border-white/5 mt-2">
          <button 
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-[10px] uppercase tracking-[0.2em] text-accent hover:text-white transition-colors"
          >
            {isSignUp ? 'Already have a node? Decrypt' : 'New analyst node? Initialize'}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
