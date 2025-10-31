import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Andamaina Madhuramaina."
}

export default function SongPage() {
  const teluguTitle = "అందమైన మధురమైన"
  const englishTitle = "Andamaina Madhuramaina."
  const teluguLyrics = `
అందమైన మధురమైన నామం ఎవరిది
మహిమాన్వితుడు మహిజన రక్షకుడు
ఆయనేసు యేసు యేసు (2)
||అందమైన||

సైన్యములకు అధిపతివి నీవే ఓ రాజా
లోకమును రక్షించు ఇమ్మానుయేలా (2)
మా పాలి దైవమా ఓ శ్రీ యేసా
స్తుతింతు నిన్ను నా ఆత్మ యేసయ్య (2)
||అందమైన||

కొండ నీవే కోట నీవే నీవే యేసయ్యా
ఆకలి తీర్చి ఆదుకునే తండ్రివి నీవే (2)
నీ ఒడిలో చేర్చుమా ఓ శ్రీ యేసా
స్తుతింతు నిన్ను నా ఆత్మ యేసయ్య (2)
||అందమైన||

చీకటి నుండి వెలుగు లోనికి నడిపించావు
మానవులను ప్రేమించి చూపించావు (2)
మా కోసం మరణించి చూపించావు
స్తుతింతు నిన్ను నా ఆత్మ యేసయ్య (2)
||అందమైన||



`
  const englishLyrics = `
Andamaina Madhuramaina Naamam Evaridi
Mahimaanvithudu Mahijana Rakshakudu
Aayanesu Yesu Yesu (2)
||Andamaina||

Sainyamulaku Adhipathivi Neeve O Raajaa
Lokamunu Rakshinchu Immaanuyelaa (2)
Maa Paali Daivamaa O Shree Yesaa
Sthuthinthu Ninnu Naa Aathma Yesayya (2)
||Andamaina||

Konda Neeve Kota Neeve Neeve Yesayyaa
Aakali Theerchi Aadukune Thandrivi Neeve (2)
Nee Odilo Cherchumaa O Shree Yesaa
Sthuthinthu Ninnu Naa Aathma Yesayya (2)
||Andamaina||

Cheekati Nundi Velugu Loniki Nadipinchaavu
Maanavulanu Preminchi Choopinchaavu (2)
Maa Kosam Maraninchi Choopinchaavu
Sthuthinthu Ninnu Naa Aathma Yesayya (2)
||Andamaina||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Andamaina Madhuramaina."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Andamaina Madhuramaina."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
