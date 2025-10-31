import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesutho Teevigaanu Podamaa."
}

export default function SongPage() {
  const teluguTitle = "యేసుతో ఠీవిగాను పోదమా"
  const englishTitle = "Yesutho Teevigaanu Podamaa."
  const teluguLyrics = `యేసుతో ఠీవిగాను పోదమా
అడ్డుగా వచ్చు వైరి గెల్వను
యుద్ధనాదంబుతో బోదము
||యేసుతో||

రారాజు సైన్యమందు చేరను
ఆ రాజు దివ్య సేవ చేయను (2)
యేసు రాజు ముందుగా ధ్వజము బట్టి నడువగా (2)
యేసుతో ఠీవిగాను వెడలను
||యేసుతో||

విశ్వాస కవచమును ధరించుచు
ఆ రాజు నాజ్ఞ మదిని నిల్పుచు (2)
అనుదినంబు శక్తిని పొందుచున్నవారమై (2)
యేసుతో ఠీవిగాను వెడలను
||యేసుతో||

శోధనలు మనల చుట్టి వచ్చినా
సాతాను అంబులెన్ని తగిలినా (2)
భయములేదు మనకిక ప్రభువు చెంత నుందుము (2)
యేసుతో ఠీవిగాను వెడలను
||యేసుతో||

ఓ యువతి యువకులారా చేరుడి
శ్రీ యేసురాజు వార్త చాటుడి (2)
లోకమంత ఏకమై యేసునాథు గొల్వను (2)
సాధనంబెవరు నీవు నేనెగా
||యేసుతో||


`
  const englishLyrics = `Yesutho Teevigaanu Podamaa
Addugaa Vachchu Vairi Gelvanu
Yudhdhanaadambutho Bodamu
||Yesutho||

Raaraaju Sainyamandu Cheranu
Aa Raaju Divya Seva Cheyanu (2)
Yesu Raaju Mundugaa
Dhvajamu Batti Naduvagaa (2)
Yesutho teevigaanu Vedalanu
||Yesutho||

Vishwaasa Kavachamunu Dharinchuchu
Aa Raaju Naagna Madini Nilpuchu (2)
Anudinambu Shakthini
Ponduchunnavaaramai (2)
Yesutho teevigaanu Vedalanu
||Yesutho||

Shodhanalu Manala Chutti Vachchinaa
Saathaanu Ambulenni Thagilinaa (2)
Bhayamuledu Manakika
Prabhuvu Chentha Nundumu (2)
Yesutho teevigaanu Vedalanu
||Yesutho||

O Yuvathi Yuvakulaaraa Cherudi
Sree Yesuraaja Vaartha Chaatudi (2)
Lokamantha Yekamai
Yesunaathu Golvanu (2)
Saadhanambevaru Neevu Nenegaa
||Yesutho||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesutho Teevigaanu Podamaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesutho Teevigaanu Podamaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
