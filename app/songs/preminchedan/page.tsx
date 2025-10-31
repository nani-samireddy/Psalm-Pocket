import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Preminchedan."
}

export default function SongPage() {
  const teluguTitle = "ప్రేమించెదన్"
  const englishTitle = "Preminchedan."
  const teluguLyrics = `ప్రేమించెదన్ అధికముగా
ఆరాధింతున్ ఆసక్తితో (2)
నిన్ను పూర్ణ మనసుతో ఆరాధింతున్
పూర్ణ బలముతో ప్రేమించెదన్
ఆరాధన ఆరాధనా
ఆ.. ఆ.. ఆరాధన ఆరాధనా (2)
ఎబినేజరే ఎబినేజరే
ఇంత వరకు ఆదుకొన్నావే (2)
ఇంత వరకు ఆదుకొన్నావే
|| నిన్ను పూర్ణ ||

ఎల్రోహి ఎల్రోహి
నన్ను చూచావే వందనమయ్యా (2)
నన్ను చూచావే వందనమయ్యా
|| నిన్ను పూర్ణ ||

యెహోవా రాఫా యెహోవా రాఫా
స్వస్థపరిచావే వందనమయ్యా (2)
స్వస్థపరిచావే వందనమయ్యా
|| నిన్ను పూర్ణ ||


`
  const englishLyrics = `Preminchedan Adhikamugaa
Aaradhinthun Aasakthitho (2)
Ninnu Poorna Manasutho Aaraadhinthun
Poorna Balamutho Preminchedan
Aaraadhana Aaraadhanaa
Aa.. Aa..Aaraadhana Aaraadhanaa (2)
Ebinejare Ebinejare
Intha Varaku Aadukonnaave (2)
Intha Varaku Aadukonnaave
|| Ninnu Poorna ||

Elrohi Elrohi
Nannu Choochaave Vandanamayyaa (2)
Nannu Choochaave Vandanamayyaa
|| Ninnu Poorna ||

Yehovaa Raaphaa Yehovaa Raaphaa
Swasthaparichaave Vandanamayyaa (2)
Swasthaparichaave Vandanamayyaa
|| Ninnu Poorna ||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Preminchedan."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Preminchedan."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
