'use client';

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Camera, Upload, CheckCircle, AlertTriangle, Loader2 } from 'lucide-react';

function InspectionForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const bookingId = searchParams.get('id');
  
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleInspect = async () => {
    if (!image || !bookingId) return;

    setLoading(true);
    const formData = new FormData();
    formData.append('image', image);
    formData.append('bookingId', bookingId);
    formData.append('type', 'Pickup');

    try {
      const response = await fetch('/api/inspect', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setResult(data.result);
    } catch (error: any) {
      alert('Error during inspection: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '2rem' }}>AI Car Inspection</h1>
      
      <div className="grid grid-cols-2">
        <div className="card">
          <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem' }}>Upload Photo</h3>
          <p style={{ color: 'var(--secondary)', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
            Please take a clear photo of the car from the front/side to verify its condition.
          </p>
          
          <div style={{ 
            width: '100%', 
            height: '250px', 
            border: '2px dashed var(--border)', 
            borderRadius: 'var(--radius)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1.5rem',
            overflow: 'hidden',
            position: 'relative'
          }}>
            {preview ? (
              <img src={preview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <div style={{ textAlign: 'center', color: 'var(--secondary)' }}>
                <Camera size={48} style={{ marginBottom: '0.5rem' }} />
                <p>No photo selected</p>
              </div>
            )}
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleImageChange}
              style={{ position: 'absolute', opacity: 0, width: '100%', height: '100%', cursor: 'pointer' }}
            />
          </div>
          
          <button 
            onClick={handleInspect} 
            className="btn btn-primary" 
            style={{ width: '100%' }}
            disabled={!image || loading}
          >
            {loading ? <><Loader2 className="animate-spin" /> Analyzing...</> : 'Analyze with Gemini AI'}
          </button>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem' }}>Inspection Results</h3>
          {result ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ padding: '1rem', backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 'var(--radius)' }}>
                <p style={{ fontWeight: 'bold', color: '#166534', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <CheckCircle size={18} /> Analysis Complete
                </p>
              </div>
              <pre style={{ 
                backgroundColor: '#f8fafc', 
                padding: '1rem', 
                borderRadius: 'var(--radius)', 
                fontSize: '0.875rem',
                whiteSpace: 'pre-wrap',
                fontFamily: 'inherit'
              }}>
                {typeof result === 'string' ? result : JSON.stringify(result, null, 2)}
              </pre>
              <button onClick={() => router.push('/dashboard')} className="btn btn-outline" style={{ marginTop: '1rem' }}>
                Back to Dashboard
              </button>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--secondary)' }}>
              {loading ? <p>Processing image...</p> : <p>Upload a photo to see AI analysis results.</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function InspectionPage() {
  return (
    <Suspense fallback={<p>Loading inspection...</p>}>
      <InspectionForm />
    </Suspense>
  );
}
