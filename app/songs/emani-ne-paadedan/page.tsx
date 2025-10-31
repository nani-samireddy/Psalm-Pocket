import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Emani Ne Paadedan."
}

export default function SongPage() {
  const teluguTitle = "ఏమని నే పాడెదన్"
  const englishTitle = "Emani Ne Paadedan."
  const teluguLyrics = `ఏమని నే పాడెదన్ – ఎట్లు నిన్ను స్తుతియింతును
ఏమని నే పాడెదన్ – ఎట్లు నిన్ను స్తుతియింతును (2)
నిన్ను ఏమని నే పాడెదన్ – ఎట్లు నిన్ను స్తుతియింతును
రక్తం కార్చిన రక్షకుడా – కనికర సంపన్నుడా (2)
కనికర సంపన్నుడా – అయ్యా కనికర సంపన్నుడా (2)
అభిషేకించి ఆదరించినా – ఆదరణ నాయకుడా (2)
ఆదరణ నాయకుడా – అయ్యా ఆదరణ నాయకుడా (2)
నీ పాదాల దరి చేరి – తనివి తీరా ముద్దాడెదన్ (2)
తనివి తీరా ముద్దాడెదన్ – అయ్యా తనివి తీరా ముద్దాడెదన్ (2)
నిన్ను విడచి వేరెవ్వరు – ఉత్తముడా నీవేనయ్యా (2)
ఉత్తముడా నీవేనయ్యా – అయ్యా ఉత్తముడా నీవేనయ్యా (2)
రాకడలో కొనిపోదువు – నీతో నేనుందును (2)
నీతో నేనుందును – అయ్యా నీతో నేనుందును (2)

`
  const englishLyrics = `Emani Ne Paadedan – Etlu Ninnu Sthuthiyinthunu
Emani Ne Paadedan – Etlu Ninnu Sthuthiyinthunu (2)
Ninnu Emani Ne Paadedan – Etlu Ninnu Sthuthiyinthunu
Raktham Kaarchina Rakshakudaa – Kanikara Sampannudaa (2)
Kanikara Sampannudaa – Ayyaa Kanikara Sampannudaa (2)
Abhishekinchi Aadarinchinaa – Aadarana Naayakudaa (2)
Aadarana Naayakudaa – Ayyaa Aadarana Naayakudaa (2)
Nee Paadaala Dari Cheri – Thanivi Theera Muddaadedan (2)
Thanivi Theeraa Muddaadedan – Ayyaa Thanivi Theeraa Muddaadedan (2)
Ninnu Vidachi Verevvaru – Utthamudaa Neevenayyaa (2)
Utthamudaa Neevenayyaa – Ayyaa Utthamudaa Neevenayyaa (2)
Raakadalo Konipoduvu – Neetho Nenundunu (2)
Neetho Nenundunu – Ayyaa Neetho Nenundunu (2)

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Emani Ne Paadedan."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Emani Ne Paadedan."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
