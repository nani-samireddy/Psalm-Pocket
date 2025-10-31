import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yese Naa Parihaari."
}

export default function SongPage() {
  const teluguTitle = "యేసే నా పరిహారి"
  const englishTitle = "Yese Naa Parihaari."
  const teluguLyrics = `యేసే నా పరిహారి
ప్రియ యేసే నా పరిహారి
నా జీవిత కాలమెల్ల
ప్రియ ప్రభువే నా పరిహారి (2)
||యేసే నా||

ఎన్ని కష్టాలు కలిగిననూ
నన్ను కృంగించె భాదలెన్నో (2)
ఎన్ని నష్టాలు వాటిల్లినా
ప్రియ ప్రభువే నా పరిహారి (2)
||యేసే నా||

నన్ను సాతాను వెంబడించినా
నన్ను శత్రువు ఎదిరించినా (2)
పలు నిందలు నను చుట్టినా
ప్రియ ప్రభువే నా పరిహారి (2)
||యేసే నా||

మణి మాన్యాలు లేకున్ననూ
పలు వేదనలు వేధించినా (2)
నరులెల్లరు నను విడచినా
ప్రియ ప్రభువే నా పరిహారి (2)
||యేసే నా||

బహు వ్యాధులు నను సోకినా
నాకు శాంతి కరువైనా (2)
నను శోధకుడు శోధించినా
ప్రియ ప్రభువే నా పరిహారి (2)
||యేసే నా||

దేవా నీవే నా ఆధారం
నీ ప్రేమకు సాటెవ్వరూ (2)
నా జీవిత కాలమంతా
నిన్ను పాడి స్తుతించెదను (2)
||యేసే నా||


`
  const englishLyrics = `Yese Naa Parihaari
Priya Yese Naa Parihaari
Naa Jeevitha Kaalamella
Priya Prabhuve Naa Parihaari (2)
||Yese Naa||

Yenni Kashtaalu Kaliginanoo
Nannu Krunginche Bhaadalenno (2)
Yenni Nashtalu Vaatillinaa
Priya Prabhuve Naa Parihaari (2)
||Yese Naa||

Nannu Sathaanu Vembadinchinaa
Nannu Shathruvu Edirinchinaa (2)
Palu Nindalu Nanu Chuttinaa
Priya Prabhuve Naa Parihaari (2)
||Yese Naa||

Mani Maanyaalu Lekunnanoo
Palu Vedanalu Vedhinchinaa (2)
Narulellaru Nanu Vidachinaa
Priya Prabhuve Naa Parihaari (2)
||Yese Naa||

Bahu Vyaadhulu Nanu Sokinaa
Naaku Shaanthi Karuvainaa (2)
Nanu Shodhakudu Shodhinchinaa
Priya Prabhuve Naa Parihaari (2)
||Yese Naa||

Devaa Neeve Naa Aadhaaram
Nee Premaku Saatevvaru (2)
Naa Jeevitha Kaalamanthaa
Ninnu Paadi Sthuthinchedanu (2)
||Yese Naa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yese Naa Parihaari."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yese Naa Parihaari."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
