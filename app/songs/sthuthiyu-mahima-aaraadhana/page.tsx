import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Sthuthiyu Mahima (Aaraadhana)."
}

export default function SongPage() {
  const teluguTitle = "స్తుతియు మహిమ (ఆరాధన)"
  const englishTitle = "Sthuthiyu Mahima (Aaraadhana)."
  const teluguLyrics = `స్తుతియు మహిమ ఘనత నీకే
యుగ యుగములు కలుగును దేవా (2)
పరమందు దూతలతో
ఇహమందు శుద్ధులతో (2)
కొనియాడబడుచున్న దేవా (2)
ఆరాధన ఆరాధన (2)
పరిశుద్ధుడా పరిపూర్ణుడా
పరిశుద్ధ స్థలములలో వసియించువాడా (2)
ఆరాధన ఆరాధన (2)
ఆ.. ఆ.. ఆ.. హల్లెలూయా (4)
యుగ యుగములకు తర తరములకు
మహిమా నీకే
స్తుతి పాత్రుడా స్తోత్రార్హుడా
స్తుతుల మీద ఆసీనుడా (2)
ఆరాధన ఆరాధన (2)
||స్తుతియు||

మహిమా నీకే మహోన్నతుడా
మనసారా నిన్నే స్తుతియింతుము (2)
ఆరాధన ఆరాధన (2)
||స్తుతియు||


`
  const englishLyrics = `Sthuthiyu Mahima Ghanatha Neeke
Yuga Yugamulu Kalugunu Devaa (2)
Paramandu Doothalatho
Ihamandu Shuddhulatho (2)
Koniyaadabaduchunna Devaa (2)
Aaraadhana Aaraadhana (2)
Parishuddhudaa Paripoornudaa
Parishuddha Sthalamulalo Vasiyinchuvaadaa (2)
Aaraadhana Aaraadhana (2)
Aa.. Aa.. Aa.. Hallelooyaa (4)
Yuga Yugamulaku Thara Tharamulaku
Mahimaa Neeke
Sthuthi Paathrudaa Sthothraarhudaa
Sthuthula Meeda Aaseenudaa (2)
Aaraadhana Aaraadhana (2)
||Sthuthiyu||

Mahimaa Neeke Mahonnathudaa
Manasaaraa Ninne Sthuthiyinthumu (2)
Aaraadhana Aaraadhana (2)
||Sthuthiyu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Sthuthiyu Mahima (Aaraadhana)."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Sthuthiyu Mahima (Aaraadhana)."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
