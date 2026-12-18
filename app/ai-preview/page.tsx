'use client';

import { useState, useEffect } from 'react';
import { Sparkles, Shield, Car, Loader2, AlertCircle, RotateCcw, ArrowRight, MessageSquare, Phone } from 'lucide-react';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import ImageUpload from '../components/ImageUpload';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { site } from '@/lib/site';

type ServiceKey = 'paint-correction' | 'ceramic-coating' | 'interior-detail';
type Step = 'idle' | 'loading' | 'result' | 'error';

const SERVICES = [
  {
    key: 'paint-correction' as ServiceKey,
    label: 'Paint Correction',
    description: 'Remove swirls, scratches & restore deep gloss',
    price: '$199',
    icon: Sparkles,
    tip: 'Upload an exterior photo of your car',
  },
  {
    key: 'ceramic-coating' as ServiceKey,
    label: 'Ceramic Coating',
    description: 'Mirror-like hydrophobic shine that lasts years',
    price: '$700',
    icon: Shield,
    tip: 'Upload an exterior photo of your car',
  },
  {
    key: 'interior-detail' as ServiceKey,
    label: 'Interior Detail',
    description: 'Deep clean: seats, carpet, trim & more',
    price: '$199',
    icon: Car,
    tip: 'Upload an interior photo of your car',
  },
] as const;

function StepLabel({ num, text }: { num: string; text: string }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div
        className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-black shrink-0"
        style={{ background: 'oklch(0.76 0.14 86)' }}
      >
        {num}
      </div>
      <p className="text-sm font-semibold text-foreground uppercase tracking-wider">{text}</p>
    </div>
  );
}

export default function AiPreviewPage() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceKey | null>(null);
  const [step, setStep] = useState<Step>('idle');
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFileSelect = (file: File, url: string) => {
    if (!file || !url) {
      setUploadedFile(null);
      setPreviewUrl(null);
      setResultImage(null);
      if (step === 'result' || step === 'error') setStep('idle');
      return;
    }
    setUploadedFile(file);
    setPreviewUrl(url);
    setResultImage(null);
    if (step === 'result' || step === 'error') setStep('idle');
  };

  const handleGenerate = async () => {
    if (!uploadedFile || !selectedService) return;
    setStep('loading');
    setResultImage(null);
    setErrorMsg('');

    try {
      const fd = new FormData();
      fd.append('image', uploadedFile);
      fd.append('service', selectedService);

      const res = await fetch('/api/ai-preview', { method: 'POST', body: fd });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Generation failed. Please try again.');

      setResultImage(data.editedImage);
      setStep('result');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setStep('error');
    }
  };

  const handleReset = () => {
    setStep('idle');
    setErrorMsg('');
    setResultImage(null);
  };

  const activeService = SERVICES.find((s) => s.key === selectedService);
  const canGenerate = !!uploadedFile && !!selectedService && step !== 'loading';

  return (
    <>
      <Nav />

      {/* Hero */}
      <section className="pt-28 pb-14 bg-background hero-pattern">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full border mb-6"
            style={{ color: 'oklch(0.76 0.14 86)', borderColor: 'oklch(0.76 0.14 86 / 0.3)', background: 'oklch(0.76 0.14 86 / 0.08)' }}
          >
            <Sparkles size={12} />
            AI-Powered Preview
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
            See Your Car,{' '}
            <span style={{ color: 'oklch(0.76 0.14 86)' }}>Transformed</span>
          </h1>
          <p className="text-muted-foreground text-base sm:text-lg max-w-xl mx-auto">
            Upload a photo, choose a service, and watch AI show you exactly what your car will look like after we&apos;re done.
          </p>
        </div>
      </section>

      {/* Wizard */}
      <section className="pb-24 bg-background">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 space-y-8">

            {/* Step 1 - Upload */}
            <div>
              <StepLabel num="1" text="Upload your car photo" />
              {selectedService && (
                <p className="text-xs text-muted-foreground mb-3 flex items-center gap-1.5">
                  <span style={{ color: 'oklch(0.76 0.14 86)' }}>Tip:</span>
                  {SERVICES.find((s) => s.key === selectedService)?.tip}
                </p>
              )}
              <ImageUpload
                onFileSelect={handleFileSelect}
                previewUrl={previewUrl}
                disabled={step === 'loading'}
              />
            </div>

            {/* Divider */}
            <div className="border-t border-border" />

            {/* Step 2 - Service */}
            <div>
              <StepLabel num="2" text="Choose a service to preview" />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {SERVICES.map((svc) => {
                  const Icon = svc.icon;
                  const isSelected = selectedService === svc.key;
                  return (
                    <button
                      key={svc.key}
                      onClick={() => {
                        setSelectedService(svc.key);
                        if (step === 'result' || step === 'error') {
                          setStep('idle');
                          setResultImage(null);
                        }
                      }}
                      disabled={step === 'loading'}
                      className={`text-left rounded-xl border p-4 transition-all ${
                        isSelected
                          ? 'border-primary bg-primary/10'
                          : 'border-border bg-background hover:border-primary/50'
                      } disabled:opacity-50 disabled:cursor-not-allowed`}
                    >
                      <Icon
                        size={20}
                        className="mb-2"
                        style={{ color: isSelected ? 'oklch(0.76 0.14 86)' : 'oklch(0.58 0.02 80)' }}
                      />
                      <p className={`text-sm font-semibold ${isSelected ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {svc.label}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5 leading-snug">{svc.description}</p>
                      <p
                        className="text-xs font-bold mt-2"
                        style={{ color: 'oklch(0.76 0.14 86)' }}
                      >
                        Starting at {svc.price}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-border" />

            {/* Step 3 - Generate */}
            <div>
              <StepLabel num="3" text="Generate your AI preview" />
              <button
                onClick={handleGenerate}
                disabled={!canGenerate}
                className="w-full flex items-center justify-center gap-2.5 font-semibold py-3.5 rounded-xl transition-all text-base"
                style={
                  canGenerate
                    ? {
                        background: 'oklch(0.76 0.14 86)',
                        color: '#000',
                        boxShadow: '0 0 24px oklch(0.76 0.14 86 / 0.35)',
                      }
                    : {
                        background: 'oklch(0.24 0.02 80)',
                        color: 'oklch(0.58 0.02 80)',
                        cursor: 'not-allowed',
                      }
                }
              >
                {step === 'loading' ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Generating preview…
                  </>
                ) : (
                  <>
                    <Sparkles size={18} />
                    {activeService ? `Preview ${activeService.label}` : 'Generate Preview'}
                    {canGenerate && <ArrowRight size={18} />}
                  </>
                )}
              </button>
              {!uploadedFile && !selectedService && (
                <p className="text-xs text-muted-foreground text-center mt-2">
                  Upload a photo and select a service to get started
                </p>
              )}
              {uploadedFile && !selectedService && (
                <p className="text-xs text-muted-foreground text-center mt-2">
                  Select a service above to continue
                </p>
              )}
              {!uploadedFile && selectedService && (
                <p className="text-xs text-muted-foreground text-center mt-2">
                  Upload a photo above to continue
                </p>
              )}
            </div>

            {/* Loading state */}
            {step === 'loading' && (
              <div className="flex flex-col items-center gap-4 py-6 border-t border-border">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ background: 'oklch(0.76 0.14 86 / 0.12)' }}
                >
                  <Sparkles size={28} style={{ color: 'oklch(0.76 0.14 86)' }} className="animate-pulse" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-foreground">AI is transforming your car…</p>
                  <p className="text-xs text-muted-foreground mt-1">This usually takes 15–30 seconds</p>
                </div>
                <div className="w-48 h-1.5 rounded-full bg-border overflow-hidden">
                  <div
                    className="h-full rounded-full animate-pulse"
                    style={{ width: '60%', background: 'oklch(0.76 0.14 86)' }}
                  />
                </div>
              </div>
            )}

            {/* Result */}
            {step === 'result' && resultImage && previewUrl && activeService && (
              <div className="space-y-6 border-t border-border pt-6">
                <div>
                  <p className="text-xs text-muted-foreground text-center uppercase tracking-widest mb-3">
                    Drag to compare
                  </p>
                  <BeforeAfterSlider
                    beforeSrc={previewUrl}
                    afterSrc={resultImage}
                    beforeAlt="Your car before"
                    afterAlt={`Your car after ${activeService.label}`}
                  />
                </div>

                <div className="bg-background border border-border rounded-xl p-5 text-center">
                  <p className="text-sm text-muted-foreground mb-1">Like what you see?</p>
                  <p className="font-display text-xl font-semibold text-foreground mb-4">
                    Book {activeService.label} from{' '}
                    <span style={{ color: 'oklch(0.76 0.14 86)' }}>{activeService.price}</span>
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={site.phoneHref}
                      className="inline-flex items-center gap-2 font-semibold px-8 py-3.5 rounded-xl transition-colors text-sm"
                      style={{ background: 'oklch(0.76 0.14 86)', color: '#000' }}
                    >
                      <Phone size={16} />
                      Call {site.phoneDisplay}
                    </a>
                    <a
                      href={site.smsHref}
                      className="inline-flex items-center gap-2 font-semibold px-8 py-3.5 rounded-xl border border-border text-foreground hover:border-primary/50 transition-colors text-sm"
                    >
                      <MessageSquare size={16} />
                      Text us
                    </a>
                  </div>
                  <p className="text-xs text-muted-foreground mt-3">
                    We come to you &bull; Bay Area
                  </p>
                </div>

                <div className="flex justify-center">
                  <button
                    onClick={handleReset}
                    className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <RotateCcw size={12} />
                    Try a different photo or service
                  </button>
                </div>
              </div>
            )}

            {/* Error */}
            {step === 'error' && (
              <div className="flex flex-col items-center gap-4 py-8 border-t border-border">
                <AlertCircle size={36} className="text-red-400" />
                <div className="text-center">
                  <p className="text-sm font-semibold text-foreground">Preview failed</p>
                  <p className="text-xs text-muted-foreground mt-1 max-w-sm">{errorMsg}</p>
                </div>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 border border-border text-sm px-4 py-2 rounded-lg hover:border-primary/50 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <RotateCcw size={14} />
                  Try Again
                </button>
              </div>
            )}
          </div>

          {/* Trust signals */}
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            {[
              { label: '5-Star Rated', sub: 'on Google' },
              { label: 'Mobile Service', sub: 'We come to you' },
              { label: 'Bay Area', sub: 'San Jose & surrounding' },
            ].map((item) => (
              <div key={item.label} className="bg-card border border-border rounded-xl py-4 px-3">
                <p className="text-sm font-semibold text-foreground">{item.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />

    </>
  );
}
