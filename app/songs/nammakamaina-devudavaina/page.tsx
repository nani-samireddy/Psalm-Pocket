import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nammakamaina Devudavaina."
}

export default function SongPage() {
  const teluguTitle = "నమ్మకమైన దేవుడవైన"
  const englishTitle = "Nammakamaina Devudavaina."
  const teluguLyrics = `
నమ్మకమైన దేవుడవైన నీవే చాలు యేసయ్యా (2)
నేనేమైయున్నా ఏ స్థితిలో ఉన్నా (2)
ఇంకేమి కోరుకోనయ్యా (2)
||నమ్మకమైన||

ఆప్తులైన వారే హాని చేయచూసినా
మిత్రులే నిలువకుండినా (2)
న్యాయము తీర్చే నీవు నాకుంటే (2)
చాలు యేసయ్యా (2)
||నమ్మకమైన||

జ్ఞానమంత చూపి శక్తి ధారపోసినా
నష్టమే మిగులుచుండినా (2)
శాపము బాపే నీవు నాకుంటే (2)
చాలు యేసయ్యా (2)
||నమ్మకమైన||

కష్ట కాలమందు గుండె జారిపోయినా
గమ్యమే తెలియకుండినా (2)
సాయము చేసే నీవు నాకుంటే (2)
చాలు యేసయ్యా (2)
||నమ్మకమైన||



`
  const englishLyrics = `
Nammakamaina Devudavaina Neeve Chaalu Yesayyaa (2)
Nenemaiyunnaa Ae Sthithilo Unnaa (2)
Inkemi Korukonayyaa (2)
||Nammakamaina||

Aapthulaina Vaare Haani Cheyachoosinaa
Mithrule Niluvakundinaa (2)
Nyaayamu Theerche Neevu Naakunte (2)
Chaalu Yesayyaa (2)
||Nammakamaina||

Gnaanamantha Choopi Shakthi Dhaaraposinaa
Nashtame Miguluchundinaa (2)
Shaapamu Baape Neevu Naakunte (2)
Chaalu Yesayyaa (2)
||Nammakamaina||

Kashta Kaalamandu Gunde Jaaripoyinaa (2)
Gamyame Theliyakundinaa (2)
Saayamu Chese Neevu Naakunte (2)
Chaalu Yesayyaa (2)
||Nammakamaina||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nammakamaina Devudavaina."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nammakamaina Devudavaina."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
