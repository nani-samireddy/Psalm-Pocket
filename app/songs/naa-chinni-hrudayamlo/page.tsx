import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Chinni Hrudayamlo."
}

export default function SongPage() {
  const teluguTitle = "నా చిన్ని హృదయంలో"
  const englishTitle = "Naa Chinni Hrudayamlo."
  const teluguLyrics = `నా చిన్ని హృదయంలో యేసు ఉన్నాడు (4)
తన ప్రేమనే మాకు చూపి
తన వారసులుగా మము చేసెను
నాలో సంతోషం నాలో ఉత్సాహం
యేసయ్య నింపాడు (4)
లాలించును నను పాలించును
ఏ కీడు రాకుండా నను కాపాడును (2)
తన అరచేతిలో నన్ను చెక్కుకొనెను
ముదిమి వచ్చుఁవరకు నన్ను ఎత్తుకొనును
||నాలో||

హత్తుకొనును నను ఓదార్చును
ఎల్లప్పుడూ నాకు తోడుండును (2)
అన్ని కష్టాలు నష్టాలు ఎదురొచ్చినా
మన ప్రభు యేసుపై నీవు ఆనుకొనుము
||నాలో||


`
  const englishLyrics = `Naa Chinni Hrudayamlo Yesu Unnaadu (4)
Thana Premane Maaku Choopi
Thana Vaarasulugaa Mamu Chesenu
Naalo Santhosham Naalo Uthsaaham
Yesayye Nimpaadu (4)
Laalinchunu Nanu Paalinchunu
Ae Keedu Raakundaa Nanu Kaapaadunu (2)
Thana Arachethilo Nannu Chekkukonenu
Mudimi Vachchuvaraku Nannu Etthukonunu
||Naalo||

Hatthukonunu Nanu Odaarchunu
Ellappudu Naaku Thodundunu (2)
Anni Kashtaalu Nashtaalu Edurochchinaa
Mana Prabhu Yesupai Neevu Aanukonumu
||Naalo||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Chinni Hrudayamlo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Chinni Hrudayamlo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
