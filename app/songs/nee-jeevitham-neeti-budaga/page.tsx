import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nee Jeevitham Neeti Budaga."
}

export default function SongPage() {
  const teluguTitle = "నీ జీవితం నీటీ బుడగా"
  const englishTitle = "Nee Jeevitham Neeti Budaga."
  const teluguLyrics = `నీ జీవితం నీటీ బుడగా వంటిది
ఎప్పుడూ ఆగునో మనకూ తెలియదూ (2)
నేడే తెలుసుకో నిజమైన దేవుని
నిత్య జీవముకై వెంబడించు యేసుని
||నీ జీవితం||

ఎన్నాళ్ళూ ఈ వ్యర్ధపు ప్రయాసము
మనకై మరణించిన ప్రభుని చూడు (2)
ఈ క్షణమే వెదుకూ నీ హృదయముతో (2)
మనదగునూ.. ఆయన క్షమా రక్షణ (2)
||నీ జీవితం||

ఎన్నాళ్ళు ఈ వ్యర్ధపు ప్రయాణము
త్వరగా రానైయున్నాడు ప్రభువూ (2)
ఆయనతో పరమునకేగుటకూ (2)
నిరీక్షణ గలవారమైయుందుము (2)
||నీ జీవితం||


`
  const englishLyrics = `Nee Jeevitham Neetee Budagaa Vantidi
Eppudu Aaguno Manakoo Theliyadu (2)
Nede Thelusuko Nijamaina Devuni
Nithya Jeevamukai Vembadinchu Yesuni
||Nee Jeevitham||

Ennaallu Ee Vyardhapu Prayaasamu
Manakai Maraninchina Prabhuni Choodu (2)
Ee Kshaname Vedukoo Nee Hrudayamutho (2)
Manadagunoo.. Aayana Kshamaa Rakshana (2)
||Nee Jeevitham||

Ennaallu Ee Vyardhapu Prayaanamu
Thvaragaa Raanaiyunnaadu Prabhuvoo (2)
Aayanatho Paramunakegutakoo (2)
Nireekshana Galavaaramaiyundumu (2)
||Nee Jeevitham||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nee Jeevitham Neeti Budaga."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nee Jeevitham Neeti Budaga."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
