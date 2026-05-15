
'use client';

import React, { useState, useEffect } from 'react';
import { useUser, useFirestore, useDoc, useAuth } from '@/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Save, LogOut, ShieldCheck, Activity } from 'lucide-react';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

interface ProfileDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProfileDialog({ isOpen, onOpenChange }: ProfileDialogProps) {
  const user = useUser();
  const auth = useAuth();
  const db = useFirestore();
  const { toast } = useToast();
  
  const userDocRef = React.useMemo(() => (db && user ? doc(db, 'users', user.uid) : null), [db, user]);
  const { data: profile, loading: profileLoading } = useDoc(userDocRef);

  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName || '');
      setBio(profile.bio || '');
    } else if (user) {
      setDisplayName(user.displayName || '');
    }
  }, [profile, user]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!db || !user) return;
    setUpdating(true);

    const updateData = {
      displayName,
      bio,
      email: user.email,
      updatedAt: serverTimestamp(),
    };

    setDoc(doc(db, 'users', user.uid), updateData, { merge: true })
      .then(() => {
        toast({ title: "Node Updated", description: "Identity parameters synced with the network." });
        setUpdating(false);
      })
      .catch(async (error) => {
        const permissionError = new FirestorePermissionError({
          path: `users/${user.uid}`,
          operation: 'update',
          requestResourceData: updateData,
        });
        errorEmitter.emit('permission-error', permissionError);
        setUpdating(false);
      });
  };

  const handleSignOut = async () => {
    if (!auth) return;
    await signOut(auth);
    toast({ title: "Link Severed", description: "Terminal session terminated." });
    onOpenChange(false);
  };

  if (!user) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[450px] bg-card/95 backdrop-blur-xl border-white/10 shadow-2xl">
        <DialogHeader>
          <div className="flex items-center gap-5 mb-4 border-b border-white/5 pb-6">
            <Avatar className="w-20 h-20 border-2 border-accent/20 glow-indigo">
              <AvatarImage src={user.photoURL || ''} />
              <AvatarFallback className="bg-primary/20 text-primary font-headline font-bold text-2xl">
                {displayName ? displayName[0].toUpperCase() : 'U'}
              </AvatarFallback>
            </Avatar>
            <div className="space-y-1">
              <DialogTitle className="font-headline tracking-[0.1em] uppercase text-accent flex items-center gap-2 text-xl">
                ANALYST_PROFILE <ShieldCheck className="w-5 h-5 text-green-400" />
              </DialogTitle>
              <DialogDescription className="text-muted-foreground uppercase text-[9px] font-mono tracking-tighter opacity-70">
                UID: {user.uid}
              </DialogDescription>
              <div className="flex items-center gap-2 pt-1">
                 <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                 <span className="text-[9px] font-mono uppercase text-green-400 font-bold">Session_Active</span>
              </div>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleUpdate} className="space-y-6">
          <div className="space-y-2">
            <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Public Handle</Label>
            <Input 
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="bg-background/50 border-white/10 font-mono text-xs h-11"
              placeholder="Nebula Analyst"
            />
          </div>
          
          <div className="space-y-2">
            <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Analyst Intelligence Summary</Label>
            <Textarea 
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="bg-background/50 border-white/10 font-mono text-xs min-h-[120px] resize-none leading-relaxed"
              placeholder="Strategic observer focusing on cross-chain volatility and sentiment drifts..."
            />
          </div>

          <div className="flex gap-4 pt-4 border-t border-white/5">
            <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90 text-white font-headline uppercase text-xs h-11" disabled={updating || profileLoading}>
              <Save className="w-4 h-4 mr-2" /> {updating ? 'SYNCING...' : 'Update Node'}
            </Button>
            <Button variant="outline" className="border-destructive/20 text-destructive hover:bg-destructive/10 uppercase text-xs font-headline h-11 px-6" onClick={handleSignOut}>
              <LogOut className="w-4 h-4 mr-2" /> Terminate
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
