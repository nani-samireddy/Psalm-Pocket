import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Ninne Ninne Nammukunnaanayya."
}

export default function SongPage() {
  const teluguTitle = "నిన్నే నిన్నే నమ్ముకున్నానయ్య"
  const englishTitle = "Ninne Ninne Nammukunnaanayya."
  const teluguLyrics = `నిన్నే నిన్నే నమ్ముకున్నానయ్య
నన్ను నన్ను వీడిపోబోకయ్యా (2)
నువ్వు లేక నేను బ్రతుకలేనయ్య
నీవుంటే నాకు చాలు యేసయ్య (2)
||నిన్నే||

కన్నుల్లో కన్నీళ్లు గూడు కట్టినా
కన్నవారే కాదని నన్ను నెట్టినా (2)
కారు చీకటులే నన్ను కమ్మినా
కఠినాత్ములెందరో నన్ను కొట్టినా (2)
కఠినాత్ములెందరో నన్ను కొట్టినా
||నిన్నే||

చేయని నేరములంటకట్టినా
చేతకాని వాడనని చీదరించినా (2)
చీకు చింతలు నన్ను చుట్టినా
చెలిమే చితికి నన్ను చేర్చినా (2)
చెలిమే చితికి నన్ను చేర్చినా
||నిన్నే||


`
  const englishLyrics = `Ninne Ninne Nammukunnaanayya
Nannu Nannu Veedipokayyaa (2)
Nuvvu Leka Nenu Brathukalenayya
Neevunte Naaku Chaalu Yesayya (2)
||Ninne||

Kannulo Kanneellu Goodu Kattinaa
Kannavaare Kaadani Nannu Nettinaa (2)
Kaaru Cheekatule Nannu Kamminaa
Katinaathmulendaro Nannu Kottinaa (2)
Katinaathmulendaro Nannu Kottinaa
||Ninne||

Cheyani Neramulantakattinaa
Chethakaani Vaadanani Cheedarinchinaa (2)
Cheeku Chinthalu Nannu Chuttinaa
Chelime Chithiki Nannu Cherchinaa (2)
Chelime Chithiki Nannu Cherchinaa
||Ninne||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Ninne Ninne Nammukunnaanayya."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Ninne Ninne Nammukunnaanayya."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
