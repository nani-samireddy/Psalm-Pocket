import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Pampumu Devaa."
}

export default function SongPage() {
  const teluguTitle = "పంపుము దేవా"
  const englishTitle = "Pampumu Devaa."
  const teluguLyrics = `పంపుము దేవా దీవెనలతో – పంపుము దేవా (2)
పంపుము దయ చేత పతిత పావన నామ
పెంపుగ నీ సేవ ప్రియమొప్ప నొనరింప
||పంపుము||

మా సేవ నుండిన మా వెల్తు-లన్నియు (2)
యేసుని కొరకు నీ వెసఁగఁ క్షమియించుచు
||పంపుము||

వినిన సత్యంబును – విమలాత్మ మది నిల్పి (2)
దినదినము ఫలములు దివ్యముగ ఫలియింప
||పంపుము||

ఆసక్తితో ని-న్ననిశము సేవింప (2)
భాసురంబగు నాత్మ వాసి-కెక్కగ నిచ్చి
||పంపుము||


`
  const englishLyrics = `Pampumu Devaa Deevenalatho Pampumu Devaa (2)
Pampumu Daya Chetha Pathitha Paavana Naama
Pempuga Nee Seva Priyamoppa Nonarimpa
||Pampumu||

Maa Seva Nundina Maa Velthu-lanniyu (2)
Yesuni Koraku Nee Vesaga Kshamiyinchuchu
||Pampumu||

Vinina Sathyambunu – Vimalaathma Madi Nilpi (2)
Dinadinamu Phalamulu Divyamuga Phaliyimpa
||Pampumu||

Aasakthitho Ni-nnanishamu Sevimpa (2)
Bhaasurambagu Naathma Vaasi-kekkaga Nichchi
||Pampumu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Pampumu Devaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Pampumu Devaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
