
'use client';

import React, { useState, useEffect } from 'react';
import { useUser, useFirestore, useDoc } from '@/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { useAuth } from '@/firebase';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User, LogOut, Save, ShieldCheck } from 'lucide-react';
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
  const { data: profile } = useDoc(userDocRef);

  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');
  const [loading, setLoading] = useState(false);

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
    setLoading(true);

    const updateData = {
      displayName,
      bio,
      email: user.email,
      updatedAt: serverTimestamp(),
    };

    setDoc(doc(db, 'users', user.uid), updateData, { merge: true })
      .then(() => {
        toast({ title: "Profile Synced", description: "Identity parameters updated on-chain." });
        setLoading(false);
      })
      .catch(async (error) => {
        const permissionError = new FirestorePermissionError({
          path: `users/${user.uid}`,
          operation: 'update',
          requestResourceData: updateData,
        });
        errorEmitter.emit('permission-error', permissionError);
        setLoading(false);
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
      <DialogContent className="sm:max-w-[450px] bg-card border-white/10">
        <DialogHeader>
          <div className="flex items-center gap-4 mb-4">
            <Avatar className="w-16 h-16 border-2 border-accent/20">
              <AvatarImage src={user.photoURL || ''} />
              <AvatarFallback className="bg-accent/10 text-accent font-headline font-bold text-xl">
                {displayName ? displayName[0].toUpperCase() : 'U'}
              </AvatarFallback>
            </Avatar>
            <div>
              <DialogTitle className="font-headline tracking-widest uppercase text-accent flex items-center gap-2">
                Identity Profile <ShieldCheck className="w-4 h-4 text-green-400" />
              </DialogTitle>
              <DialogDescription className="text-muted-foreground uppercase text-[10px] font-mono">
                NODE_UID: {user.uid.substring(0, 12)}...
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleUpdate} className="space-y-6 pt-2">
          <div className="space-y-2">
            <Label className="text-[10px] uppercase font-bold text-muted-foreground">Display Handle</Label>
            <Input 
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="bg-background border-white/5 font-mono text-xs"
              placeholder="Nebula Analyst"
            />
          </div>
          
          <div className="space-y-2">
            <Label className="text-[10px] uppercase font-bold text-muted-foreground">Analyst Bio / Intelligence Summary</Label>
            <Textarea 
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="bg-background border-white/5 font-mono text-xs min-h-[100px]"
              placeholder="Strategic market observer specialized in synthetic alpha..."
            />
          </div>

          <div className="flex gap-4 pt-4 border-t border-white/5">
            <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90 text-white font-headline uppercase text-xs" disabled={loading}>
              <Save className="w-4 h-4 mr-2" /> {loading ? 'Syncing...' : 'Update Node'}
            </Button>
            <Button variant="outline" className="border-red-500/20 text-red-400 hover:bg-red-500/10 uppercase text-xs font-headline" onClick={handleSignOut}>
              <LogOut className="w-4 h-4 mr-2" /> Disconnect
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
