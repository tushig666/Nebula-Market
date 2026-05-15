
'use client';

import React, { useState } from 'react';
import { useAuth } from '@/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { LogIn, UserPlus, Github } from 'lucide-react';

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
        toast({ title: "Account Created", description: "Welcome to NEBULA Markets." });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        toast({ title: "Welcome Back", description: "Terminal session restored." });
      }
      onOpenChange(false);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Authentication Failed",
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
      toast({ title: "Success", description: "Authenticated with Google." });
      onOpenChange(false);
    } catch (error: any) {
      toast({ variant: "destructive", title: "OAuth Error", description: error.message });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[400px] bg-card border-white/10">
        <DialogHeader>
          <DialogTitle className="font-headline tracking-widest uppercase text-accent">
            {isSignUp ? 'INITIATE_PROTOCOL' : 'TERMINAL_ACCESS'}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground uppercase text-[10px]">
            {isSignUp ? 'Create new synthetic alpha identity' : 'Provide credentials for workspace decryption'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleAuth} className="space-y-4 pt-4">
          <div className="space-y-2">
            <Label className="text-[10px] uppercase font-bold text-muted-foreground">Email Vector</Label>
            <Input 
              type="email" 
              placeholder="id@nebula.markets" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-background border-white/5 font-mono text-xs"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-[10px] uppercase font-bold text-muted-foreground">Pass-Key</Label>
            <Input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="bg-background border-white/5 font-mono text-xs"
            />
          </div>
          
          <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-headline uppercase text-xs" disabled={loading}>
            {loading ? 'Processing...' : (isSignUp ? 'Create Identity' : 'Establish Link')}
          </Button>
        </form>

        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-white/5" /></div>
          <div className="relative flex justify-center text-[8px] uppercase tracking-widest"><span className="bg-card px-2 text-muted-foreground">Or Connect Via</span></div>
        </div>

        <Button variant="outline" className="w-full border-white/5 hover:bg-white/5 text-[10px] uppercase font-headline" onClick={handleGoogleSignIn}>
          <Github className="w-4 h-4 mr-2" /> Google Auth Protocol
        </Button>

        <div className="text-center pt-4">
          <button 
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-[10px] uppercase tracking-widest text-accent hover:underline"
          >
            {isSignUp ? 'Existing Identity? Decrypt' : 'New Node? Initialize'}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
