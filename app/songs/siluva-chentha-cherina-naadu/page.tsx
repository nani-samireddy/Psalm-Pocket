import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Siluva Chentha Cherina Naadu."
}

export default function SongPage() {
  const teluguTitle = "సిలువ చెంత చేరిననాడు"
  const englishTitle = "Siluva Chentha Cherina Naadu."
  const teluguLyrics = `సిలువ చెంత చేరిననాడు
కలుషములను కడిగివేయున్
పౌలువలెను సీలవలెను
సిద్ధపడిన భక్తులజూచి
కొండలాంటి బండలాంటి
మొండి హృదయంబు మండించు
పండియున్న పాపులనైన
పిలచుచుండే పరము చేర
||సిలువ||

వంద గొర్రెల మందలోనుండి
ఒకటి తప్పి ఒంటరియాయే
తొంబది తొమ్మిది గొర్రెల విడిచి
ఒంటరియైన గొర్రెను వెదకెన్
||సిలువ||

తప్పిపోయిన కుమారుండు
తండ్రిని విడచి తరలిపోయే
తప్పు తెలిసి తిరిగిరాగా
తండ్రియతని జేర్చుకొనియే
||సిలువ||

పాపి రావా పాపము విడచి
పరిశుద్ధుల విందుల జేర
పాపుల గతిని పరికించితివా
పాతాళంబే వారి యంతము
||సిలువ||


`
  const englishLyrics = `Siluva Chentha Cherinanaadu
Kalushamulanu Kadigiveyun
Pouluvalenu Seelavalenu
Sidhdhapadina Bhakthulajoochi
Kondalaanti Bandalaanti
Mondi Hrudayambu Mandinchu
Pandiyunna Paapulanaina
Pilachuchunde Paramu Chera
||Siluva||

Vanda Gorrela Mandalonundi
Okati Thappi Ontariyaaye
Thombadi Thommidi Gorrela Vidichi
Ontariyaina Gorrenu Vedaken
||Siluva||

Thappipoyina Kumaarundu
Thandrini Vidachi Tharalipoye
Thappu Thelisi Thirigiraaga
Thandriyathani Jerchukoniye
||Siluva||

Paapi Raava Paapamu Vidachi
Parishudhdhula Vindula Jera
Paapula Gathini Parikinchithivaa
Paathaalambe Vaari Yanthamu
||Siluva||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Siluva Chentha Cherina Naadu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Siluva Chentha Cherina Naadu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
