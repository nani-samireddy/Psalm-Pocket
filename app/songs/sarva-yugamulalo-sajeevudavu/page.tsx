import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Sarva Yugamulalo Sajeevudavu."
}

export default function SongPage() {
  const teluguTitle = "సర్వయుగములలో సజీవుడవు"
  const englishTitle = "Sarva Yugamulalo Sajeevudavu."
  const teluguLyrics = `సర్వ యుగములలో సజీవుడవు
సరిపోల్చగలనా నీ సామర్ధ్యమును
కొనియాదగినది నీ దివ్య తేజం
నా ధ్యానం నా ప్రాణం నీవే యేసయ్యా (2)
ప్రేమతో ప్రాణమును అర్పించినావు
శ్రమల సంకెళ్ళైన శత్రువును కరుణించువాడవు నీవే (2)
శూరులు నీ యెదుట వీరులు కారెన్నడు
జగతిని జయించిన జయశీలుడా (2)
||సర్వ యుగములలో||

స్తుతులతో దుర్గమును స్థాపించువాడవు
శృంగ ధ్వనులతో సైన్యము నడిపించువాడవు నీవే (2)
నీ యందు ధైర్యమును నే పొందుకొనెదను
మరణము గెలిచిన బహు ధీరుడా (2)
||సర్వ యుగములలో||

కృపలతో రాజ్యమును స్థిరపరచు నీవు
బహు తరములకు క్షోభాతిశయముగా చేసితివి నన్ను (2)
నెమ్మది కలిగించే నీ బాహుబలముతో
శత్రువు నణచిన బహు శూరుడా (2)
||సర్వ యుగములలో||



`
  const englishLyrics = `Sarva Yugamulalo Sajeevudavu
Saripolchagalanaa Nee Saamardhyamunu
Koniyaadaginadi Nee Divya Thejam
Naa Dhyaanam Naa Praanam Neeve Yesayyaa (2)
Prematho Praanamunu Arpinchinaavu
Shramala Sankellaina Shathruvunu Karuninchuvaadavu Neeve (2)
Shoorulu Nee Yeduta Veerulu Kaarennadu
Jagathini Jayinchina Jayasheeludaa (2)
||Sarva Yugamulalo||

Sthuthulatho Durgamunu Sthaapinchuvaadavu
Shrunga Dhvanulatho Sainyamu Nadipinchuvaadavu Neeve (2)
Nee Yandu Dhairyamunu Ne Pondukonedanu
Maranamu Gelichina Bahu Dheerudaa (2)
||Sarva Yugamulalo||

Krupalatho Raajyamunu Sthiraparachu Neevu
Bahu Tharamulaku Kshobhaathishayamuga Chesithivi Nannu (2)
Nemmadi Kaliginche Nee Baahubalamutho
Shathruvu Nanachina Bahu Shoorudaa (2)
||Sarva Yugamulalo||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Sarva Yugamulalo Sajeevudavu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Sarva Yugamulalo Sajeevudavu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
