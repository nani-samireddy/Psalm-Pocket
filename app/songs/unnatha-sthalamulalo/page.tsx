import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Unnatha Sthalamulalo."
}

export default function SongPage() {
  const teluguTitle = "ఉన్నత స్థలములలో"
  const englishTitle = "Unnatha Sthalamulalo."
  const teluguLyrics = `ఉన్నత స్థలములలో – నను సదా నిలిపితివి
నా శ్రమ దినములలో – కృపలతో కాచితివి (2)
స్తుతులకు పాత్రుడా నన్ను మరువని దేవుడా
మహిమ నీకేనయ్యా ఎన్నడూ మారని యేసయ్యా (2)
ఆది కాలమందే నాకు ఎప్పుడో పేరు పెట్టి
తల్లి గర్భమందె నన్ను ఆనవాలు పట్టి (2)
నన్ను ఏర్పరచిన నీదు రక్షణతో నింపిన
లేని అర్హతలను నాకు వరముగా చేసిన (2) దేవా
||ఉన్నత||

కలుగు ఏ శోధన నన్ను నలుగ గొట్టకుండా
నీదు మార్గంబులో నేను వెనుక తిరుగకుండా (2)
శుద్ధ ఆత్మనిచ్చి నాకు మార్గములు చూపిన
హీనమైన నన్ను నీలో దృఢముగా మార్చిన (2) దేవా
||ఉన్నత||

గాఢాంధకారపు లోయలో నేను కొనసాగినా
పదివేల జనములు నా కుడి ప్రక్కనే కూలినా (2)
నేను భయపడనుగా నీవే ఉంటె ఆశ్రయముగా
ఏ తెగులు రాదుగా నాదు గృహమును చేరగా (2) దేవా
||ఉన్నత||


`
  const englishLyrics = `Unnatha Sthalamulalo – Nanu Sadaa Nilipithivi
Naa Shrama Dinamulalo – Krupalatho Kaachithivi (2)
Sthuthulaku Paathrudaa – Nannu Maruvani Devudaa
Mahima Neekenayyaa – Ennadu Maarani Yesayyaa (2)
||Unnatha||

Aadi Kaalamande Naaku Eppudo Peru Petti
Thalli Garbhamande Nannu Aanavaalu Patti (2)
Nannu Erparachina Needu Rakshanatho Nimpina
Leni Arhathalanu Naaku Varamugaa Chesina (2) Devaa
||Unnatha||

Kalugu Ae Shodhana Nannu Naluga Gottakundaa
Needu Maargambulo Nenu Venuka Thirugakundaa (2)
Shuddha Aathmanichchi Naaku Maargamulu Choopina
Heenamaina Nannu Nneelo Dhrudamugaa Maarchina (2) Devaa
||Unnatha||

Gaadaandhakaarapu Loyalo Nenu Konasaaginaa
Padivela Janamulu Naa Kudi Prakkane Koolinaa (2)
Nenu Bhayapadanugaa Neeve Unte Aashrayamugaa
Ae Thegulu Raadugaa Naadu Gruhamunu Cheragaa (2) Devaa
||Unnatha||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Unnatha Sthalamulalo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Unnatha Sthalamulalo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
