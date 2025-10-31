import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yehovaanu Sannuthinchedan."
}

export default function SongPage() {
  const teluguTitle = "యెహోవాను సన్నుతించెదన్ "
  const englishTitle = "Yehovaanu Sannuthinchedan."
  const teluguLyrics = `
యెహోవాను సన్నుతించెదన్
ఆయనను కీర్తించెదను
ప్రభువును ఘనపరచెదన్
ఆ నామమునే గొప్ప చేసెదన్ (2)
హల్లెలూయా హల్లెలూయా (2)
||యెహోవాను||

నాకున్న సర్వము నన్ను విడచినను
నావారే నన్ను విడచి నిందలేసినను (2)
నా యేసయ్యను చేరగా
నేనున్నానన్నాడుగా (2)
ఆయనకే స్తుతి ఆయనకే కీర్తి
యుగయుగములు చెల్లును (2)
||యెహోవాను||

నాకున్న భయములే నన్ను కృంగదీయాగా
నా హృదయం నాలోనే నలిగిపోయేగా (2)
నా యేసయ్యను చేరగా
నన్నాదరించెనుగా (2)
ఆయనకే స్తుతి ఆయనకే కీర్తి
యుగయుగములు చెల్లును (2)
||యెహోవాను||

నా ఆశలే నిరాశలై నిస్పృహలో ఉండగా
నాపైన చీకటియే నాన్నవరించెగా (2)
నా దీపము ఆరుచుండగా
నా యేసయ్య వెలిగించెగా (2)
ఆయనకే స్తుతి ఆయనకే కీర్తి
యుగయుగములు చెల్లును (2)
||యెహోవాను||



`
  const englishLyrics = `
Yehovaanu Sannuthinchedan
Aayananu Keerthinchedanu
Prabhuvunu Ghanaparachedan
Aa Naamamune Goppa Chesedan (2)
Hallelooyaa Hallelooyaa (2)
||Yehovaanu||

Naakunna Sarvamu Nannu Vidachinanu
Naavaare Nannu Vidachi Nindalesinanu (2)
Naa Yesayyanu Cheragaa
Nenunnaanannaadugaa (2)
Aayanake Sthuthi Aayanake Keerthi
Yugayugamulu Chellunu (2)
||Yehovaanu||

Naakunna Bhayamule Nannu Krungadeeyagaa
Naa Hrudayam Naalone Naligipoyegaa (2)
Naa Yesayyanu Cheragaa
Nannaadarinchenugaa (2)
Aayanake Sthuthi Aayanake Keerthi
Yugayugamulu Chellunu (2)
||Yehovaanu||

Naa Aashale Niraashalai Nispruhalo Undagaa
Naapaina Cheekatiye Nannaavarinchegaa (2)
Naa Deepamu Aaruchundagaa
Naa Yesayya Veliginchegaa (2)
Aayanake Sthuthi Aayanake Keerthi
Yugayugamulu Chellunu (2)
||Yehovaanu||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yehovaanu Sannuthinchedan."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yehovaanu Sannuthinchedan."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
