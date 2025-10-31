import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Kallallo Kanneerenduku."
}

export default function SongPage() {
  const teluguTitle = "కళ్ళల్లో కన్నీరెందుకు"
  const englishTitle = "Kallallo Kanneerenduku."
  const teluguLyrics = `కళ్ళల్లో కన్నీరెందుకు – గుండెల్లో దిగులెందుకు
ఇక నీవు కలత చెందకు
నెమ్మది లేకున్నదా – గుండెల్లో గాయమైనదా
ఇక అవి ఉండబోవుగా
యేసే నీ రక్షణ – యేసే నీ నిరీక్షణ (2)
||కళ్ళల్లో||

హోరు గాలులు వీచగా – తుఫానులు చెలరేగగా
మాట మాత్రం సెలవీయగా నిమ్మలమాయేనుగా (2)
యేసే నీ నావికా భయము చెందకు నీవిక
యేసే నీ రక్షకా కలత చెందకు నీవిక
||కళ్ళల్లో||

కరువు ఖడ్గములొచ్చినా – నింద వేదన చుట్టినా
లోకమంతా ఏకమైనా భయము చెందకుమా (2)
యేసే నీ రక్షకా – దిగులు చెందకు నీవిక
యేసే విమోచకా – సంతసించుము నీవిక
||కళ్ళల్లో||



`
  const englishLyrics = `Kallallo Kanneerenduku – Gundello Digulenduku
Ika Neevu Kalatha Chendaku
Nemmadi Lekunnadaa – Gundello Gaayamainadaa
Ika Avi Undabovugaa
Yese Nee Rakshana – Yese Nee Nireekshana (2)
||Kallallo||

Horu Gaalulu Veechagaa – Thuphaanulu Chelaregagaa
Maata Maathram Selaveeyaga Nimmalamaayenuga (2)
Yese Nee Naavikaa Bhayamu Chendaku Neevika
Yese Nee Rakshakaa Kalatha Chendaku Neevika
||Kallallo||

Karuvu Khadgamulochchinaa – Ninda Vedana Chuttinaa
Lokamanthaa Ekamainaa Bhayamu Chendakumaa (2)
Yese Nee Rakshakaa – Digulu Chendaku Neevika
Yese Vimochakaa – Santhasinchumu Neevika
||Kallallo||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Kallallo Kanneerenduku."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Kallallo Kanneerenduku."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
