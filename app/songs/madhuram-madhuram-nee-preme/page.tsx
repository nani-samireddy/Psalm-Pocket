import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Madhuram Madhuram Nee Preme."
}

export default function SongPage() {
  const teluguTitle = "మధురం మధురం నీ ప్రేమే"
  const englishTitle = "Madhuram Madhuram Nee Preme."
  const teluguLyrics = `
మధురం మధురం – నీ ప్రేమే అతి మధురం
అమరం అతి విజయం – నీ సిలువ రక్తమే విజయం
ఇమ్మానుయేలుడ నీ ప్రేమ మధురం – నీకే నా వందనం (2)
మధురం మధురం – నీ ప్రేమే అతి మధురం (2)
||మధురం||

నా శిక్షకై నా నిందలకై – ప్రాణము పెట్టిన ప్రేమ
నిందలు నిట్టూర్పులు – సేదదీర్చిన ప్రేమ (2)
సర్వోన్నతుడా సహాయకుడా
మరువగలనా నీ ప్రేమను (2)
||మధురం||

సత్యమును నాకు కేడెమును – ధరియింప చేసిన ప్రేమ
కనికరమును కలిగించగను – కల్వరికేగిన ప్రేమ (2)
మహోన్నతుడా మహా ఘనుడా
మరువగలనా నీ ప్రేమను (2)
||మధురం||



`
  const englishLyrics = `
Madhuram Madhuram – Nee Preme Athi Madhuram
Amaram Athi Vijayam – Nee Siluva Rakthame Vijayam
Immaanuyeluda Nee Prema Madhuram-Neeke Naa Vandanam(2)
Madhuram Madhuram – Nee Preme Athi Madhuram (2)
||Madhuram||

Naa Shikshakai Naa Nindalakai – Praanamu Pettina Prema
Nindalu Nittoorpulu – Sedadeerchina Prema (2)
Sarvonnathudaa Sahaayakudaa
Maruvagalanaa Nee Premanu (2)
||Madhuram||

Sathyamunu Naaku Kedemunu – Dhariyimpa Chesina Prema
Kanikaramunu Kaliginchaganu – Kalvarikegina Prema (2)
Mahonnathudaa Mahaa Ghanudaa
Maruvagalanaa Nee Premanu (2)
||Madhuram||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Madhuram Madhuram Nee Preme."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Madhuram Madhuram Nee Preme."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
