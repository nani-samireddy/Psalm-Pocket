import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesu Nan Preminchithivi."
}

export default function SongPage() {
  const teluguTitle = "యేసూ నన్ ప్రేమించితివి"
  const englishTitle = "Yesu Nan Preminchithivi."
  const teluguLyrics = `
యేసూ నన్ ప్రేమించితివి
ఆశ్రయము లేనప్పుడు – నీ శరణు వేడగానే
నా పాప భారము తొలగే (2)
||యేసూ||

నే తలచలేదెప్పుడు – నా అంతమేమౌనని (2)
నా పాపములచే నేను నిన్ను విసిగించితిని
||యేసూ||

నిన్ను నే గాంచగానే – నా జీవితము మారెను (2)
నీయందు గృచ్చబడి నిన్నంగీకరించితి
||యేసూ||

రక్షణ దొరికే నాకు – రక్తముతో నన్ను కడిగి (2)
క్రయముగా నీ చెంతకు రక్షకా తెచ్చితివి
||యేసూ||



`
  const englishLyrics = `
Yesu Nan Preminchthivi
Aashrayamu Lenappudu – Nee Sharanu Vedagaane
Naa Paapa Bhaaramu Tholage (2)
||Yesu||

Ne Thalachaledeppudu – Naa Anthamemounani (2)
Naa Paapamulache Nenu Ninnu Visiginchithini
||Yesu||

Ninnu Ne Gaanchagaane – Naa Jeevithamu Maarenu (2)
Neeyandu Gruchchabadi Ninnangeekarinchithi
||Yesu||

Rakshana Dorike Naaku – Rakthamutho Nannu Kadigi (2)
Krayamugaa Nee Chenthaku Rakshakaa Thechchithivi
||Yesu||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesu Nan Preminchithivi."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesu Nan Preminchithivi."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
