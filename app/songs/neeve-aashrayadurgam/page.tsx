import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Neeve Aashrayadurgam."
}

export default function SongPage() {
  const teluguTitle = "నీవే ఆశ్రయదుర్గం"
  const englishTitle = "Neeve Aashrayadurgam."
  const teluguLyrics = `నీవే ఆశ్రయదుర్గం – నీవే నా సహాయం
నీవే కేడెము బలము – యేసూ నీవే నా దాగు స్థలము
నీవే మార్గం సత్యం
నిత్యజీవం యేసయ్యా (2)
నీవే ఆదియు అంతం – నీవే మారని దైవం
నీవే జీవాహారం – యేసూ నీవే జీవనాధారం
నీవే మార్గం సత్యం
నిత్యజీవం యేసయ్యా (2)
నీవే రక్షణశృంగం – నీవే పునరుత్థానం (2)
పునరుత్థానుడా యేసయ్యా
నాకొరకు బలియైన రక్షకుడా (2)
నీవే మార్గం సత్యం
నిత్యజీవం యేసయ్యా (2)
నీవంటి వారే లేరు యేసయ్యా
నీవు లేని చొటే లేదు యేసయ్యా (2)
నీవే హృదయధ్యానం
యేసూ నీవే నా స్తోత్రగానం

`
  const englishLyrics = `Neeve Aashrayadurgam – Neeve Naa Sahaayam
Neeve Kedemu Balamu – Yesu Neeve Naa Daagu Sthalamu
Neeve Maargam Sathyam
Nithyajeevam Yesayyaa (2)
Neeve Aadiyu Antham – Neeve Maarani Daivam
Neeve Jeevaahaaram – Yesu Neeve Jeevanaadhaaram
Neeve Maargam Sathyam
Nithyajeevam Yesayyaa (2)
Neeve Rakshanashrungam – Neeve Punarutthaanam (2)
Punarutthaanudaa Yesayyaa
Naa Koraku Baliyaina Rakshakudaa (2)
Neeve Maargam Sathyam
Nithyajeevam Yesayyaa (2)
Neevanti Vaare Leru Yesayyaa
Neevu Leni Chote Ledu Yesayyaa (2)
Neeve Hrudayadhyaanam
Yesu Neeve Naa Sthothragaanam

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Neeve Aashrayadurgam."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Neeve Aashrayadurgam."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
