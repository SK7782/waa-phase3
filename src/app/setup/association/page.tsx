// ============================================================
// 1. ADDITIONAL IMPLEMENTATION FILES
// ============================================================

// ========================================
// File: src/app/setup/association/page.tsx
// ========================================

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase/browser-client';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { StepIndicator } from '@/components/setup/StepIndicator';

export default function AssociationSetupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [tenant, setTenant] = useState<{ slug: string; name: string } | null>(null);
  const [formData, setFormData] = useState({ slug: '', name: '' });

  useEffect(() => {
    fetchTenant();
  }, []);

  const fetchTenant = async () => {
    const { data } = await supabase()
      .from('v_single_tenant')
      .select('*')
      .single();
    
    if (data) {
      setTenant(data);
      setFormData({ slug: data.slug, name: data.name });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = tenant
      ? await supabase()
          .from('tenants')
          .update(formData)
          .eq('id', tenant.id)
      : await supabase()
          .from('tenants')
          .insert(formData);

    if (!error) {
      router.push('/setup/branding');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-600 p-8">
      <div className="max-w-4xl mx-auto">
        <StepIndicator currentStep={2} />
        
        <Card className="p-8">
          <h2 className="text-2xl font-bold mb-6">Association Details</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              id="slug"
              label="Association Slug"
              value={formData.slug}
              onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
              placeholder="my-association"
              pattern="[a-z0-9-]+"
              required
              helperText="URL-friendly identifier (lowercase, no spaces)"
            />
            
            <Input
              id="name"
              label="Association Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="My Welfare Association"
              required
            />
            
            <div className="flex gap-4">
              <Button type="button" variant="secondary" onClick={() => router.back()}>
                Back
              </Button>
              <Button type="submit" loading={loading} className="flex-1">
                Save & Continue
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}