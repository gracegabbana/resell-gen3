'use client';
import { useState } from 'react';

type Pricing = { price: number; listHigh: number; minAccept: number };
type PlatformBlock = {
  title: string;
  intro: string;
  details: string;
  tags: string[];
  hashtags: string[];
  pricing: Pricing;
};

export default function Home() {
  const [itemNotes, setItemNotes] = useState('');
  const [imageUrls, setImageUrls] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<null | {
    platforms: Record<'depop' | 'ebay' | 'poshmark' | 'mercari', PlatformBlock>;
  }>(null);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const urls = imageUrls.split('\n').map(s => s.trim()).filter(Boolean);
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemNotes, imageUrls: urls })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Failed to generate.');
      setResult(data);
    } catch (err: any) {
      setError(err?.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }

  function Block({ name, block }: { name: string; block: PlatformBlock }) {
    const pricing = `Price: $${block.pricing.price} | List High: $${block.pricing.listHigh} | Accept Offers Down To: $${block.pricing.minAccept}`;
    const container: React.CSSProperties = { border: '1px solid #ddd', borderRadius: 12, padding: 16 };
    const label: React.CSSProperties = { fontSize: 12, letterSpacing: 0.4, textTransform: 'uppercase', color: '#555', marginBottom: 6 };
    const pre: React.CSSProperties = { whiteSpace: 'pre-wrap', fontSize: 14, background: '#f7f7f7', padding: 10, borderRadius: 8 };
    const h2: React.CSSProperties = { fontSize: 18, fontWeight: 600, margin: 0, marginBottom: 6 };

    function handleCopy() {
      const text = [
        block.title,
        '',
        block.intro,
        '',
        block.details,
        '',
        'Trending Style Tags & Categories:',
        block.tags.join(', '),
        '',
        'Hashtags:',
        block.hashtags.join(' ')
      ].join('\n');
      navigator.clipboard.writeText(text);
    }

    return (
      <div style={container}>
        <h2 style={h2}>{name}</h2>
        <p style={{ fontStyle: 'italic', fontSize: 12, marginTop: 0, color: '#444' }}>{pricing}</p>

        <div style={{ marginBottom: 12 }}>
          <div style={label}>SEO-Optimized Title</div>
          <pre style={pre}>{block.title}</pre>
        </div>

        <div style={{ marginBottom: 12 }}>
          <div style={label}>Intro Paragraph</div>
          <pre style={pre}>{block.intro}</pre>
        </div>

        <div style={{ marginBottom: 12 }}>
          <div style={label}>Details</div>
          <pre style={pre}>{block.details}</pre>
        </div>

        <div style={{ marginBottom: 12 }}>
          <div style={label}>Trending Style Tags & Categories</div>
          <pre style={pre}>{block.tags.join(', ')}</pre>
        </div>

        <div style={{ marginBottom: 12 }}>
          <div style={label}>Hashtags</div>
          <pre style={pre}>{block.hashtags.join(' ')}</pre>
        </div>

        <button onClick={handleCopy} style={{ padding: '8px 12px', borderRadius: 8, background: '#000', color: '#fff', border: 0, cursor: 'pointer' }}>
          Copy This Platform
        </button>
      </div>
    );
  }

  return (
    <main style={{ maxWidth: 1000, margin: '0 auto', padding: 20 }}>
      <h1 style={{ fontSize: 22, margin: '0 0 8px 0' }}>Reselling Listing Generator</h1>
      <p style={{ fontSize: 13, color: '#555', marginTop: 0 }}>
        Paste quick notes + optional image URLs (one per line). Get platform-ready listings.
      </p>

      <form onSubmit={handleGenerate} style={{ display: 'grid', gap: 12, marginBottom: 24 }}>
        <label style={{ display: 'grid', gap: 6 }}>
          <span style={{ fontSize: 14, fontWeight: 600 }}>Item notes</span>
          <textarea
            style={{ border: '1px solid #ccc', borderRadius: 8, padding: 10, minHeight: 140 }}
            placeholder={'Brand, size, era, materials, condition (include flaws), measurements, anything special...'}
            value={itemNotes}
            onChange={e => setItemNotes(e.target.value)}
          />
        </label>

        <label style={{ display: 'grid', gap: 6 }}>
          <span style={{ fontSize: 14, fontWeight: 600 }}>Image URLs (optional, one per line)</span>
          <textarea
            style={{ border: '1px solid #ccc', borderRadius: 8, padding: 10, minHeight: 80 }}
            placeholder={'https://...jpg\nhttps://...jpg'}
            value={imageUrls}
            onChange={e => setImageUrls(e.target.value)}
          />
        </label>

        <button type="submit" disabled={loading} style={{ width: 'fit-content', padding: '10px 14px', borderRadius: 8, background: '#000', color: '#fff', border: 0, cursor: 'pointer' }}>
          {loading ? 'Generating...' : 'Generate Listings'}
        </button>
      </form>

      {error && <div style={{ color: '#b00020', marginBottom: 16 }}>{error}</div>}

      {result && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 16 }}>
          <Block name="Depop" block={result.platforms.depop} />
          <Block name="eBay" block={result.platforms.ebay} />
          <Block name="Poshmark" block={result.platforms.poshmark} />
          <Block name="Mercari" block={result.platforms.mercari} />
        </div>
      )}

      <div style={{ fontSize: 12, color: '#666', marginTop: 24 }}>
        Titles target ~80 chars, no emojis. Copy blocks are double-spaced between sections.
      </div>
    </main>
  );
}
