// ========================================
// File: src/app/setup/branding/page.tsx
// ========================================

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getBranding, setBranding } from '@/lib/branding';
import { uploadBrandingFile } from '@/lib/storage';
import { ColorPicker } from '@/components/branding/ColorPicker';
import { FileUpload } from '@/components/branding/FileUpload';
import { BrandingPreview } from '@/components/branding/BrandingPreview';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { StepIndicator } from '@/components/setup/StepIndicator';

export default function BrandingSetupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [branding, setBrandingState] = useState({
    primary_color: '#3b82f6',
    secondary_color: '#8b5cf6',
    accent_color: '#ec4899',
    logo_url: '',
    background_url: '',
  });

  useEffect(() => {
    loadBranding();
  }, []);

  const loadBranding = async () => {
    const data = await getBranding();
    if (data) {
      setBrandingState(data);
    }
  };

  const handleLogoUpload = async (file: File) => {
    const { url } = await uploadBrandingFile(file, 'theme/logo.png');
    setBrandingState({ ...branding, logo_url: url });
  };

  const handleBackgroundUpload = async (file: File) => {
    const { url } = await uploadBrandingFile(file, 'theme/background.jpg');
    setBrandingState({ ...branding, background_url: url });
  };

  const handleSubmit = async () => {
    setLoading(true);
    await setBranding(branding);
    router.push('/setup/complete');
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-600 p-8">
      <div className="max-w-6xl mx-auto">
        <StepIndicator currentStep={3} />
        
        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-6">Brand Your Association</h2>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">Colors</h3>
                <div className="grid grid-cols-3 gap-4">
                  <ColorPicker
                    label="Primary"
                    value={branding.primary_color}
                    onChange={(color) => setBrandingState({ ...branding, primary_color: color })}
                  />
                  <ColorPicker
                    label="Secondary"
                    value={branding.secondary_color}
                    onChange={(color) => setBrandingState({ ...branding, secondary_color: color })}
                  />
                  <ColorPicker
                    label="Accent"
                    value={branding.accent_color}
                    onChange={(color) => setBrandingState({ ...branding, accent_color: color })}
                  />
                </div>
              </div>
              
              <FileUpload
                label="Logo"
                accept="image/*"
                maxSize={5}
                onUpload={handleLogoUpload}
                currentFile={branding.logo_url}
              />
              
              <FileUpload
                label="Background Image"
                accept="image/*"
                maxSize={10}
                onUpload={handleBackgroundUpload}
                currentFile={branding.background_url}
              />
              
              <div className="flex gap-4">
                <Button variant="secondary" onClick={() => router.back()}>
                  Back
                </Button>
                <Button onClick={handleSubmit} loading={loading} className="flex-1">
                  Save Branding
                </Button>
              </div>
            </div>
          </Card>
          
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Live Preview</h3>
            <BrandingPreview branding={branding} />
          </div>
        </div>
      </div>
    </div>
  );
}