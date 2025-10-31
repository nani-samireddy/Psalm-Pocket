import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesu Naamam."
}

export default function SongPage() {
  const teluguTitle = "యేసు నామం"
  const englishTitle = "Yesu Naamam."
  const teluguLyrics = `
యేసు నామం సుందర నామం
యేసు నామం మధురం మధురం
జుంటి తేనెల కంటె మధురం
పాపములను క్షమియించు నామం
పాపములను తొలగించు నామం
స్వస్థపరచును యేసు నామము
అన్ని నామముల కన్న పై నామము
నిన్న నేడు ఏకరీతిగా ఉన్న నామము (2)
సుందర సుందర నామం – యేసుని నామం (2)
||యేసు నామం||

అద్వితీయ నామం – అతిశయ నామం
ఆరాధించు నామం – ఆర్భాటించు నామం (4)
సుందర సుందర నామం – యేసుని నామం (2)
||యేసు నామం||



`
  const englishLyrics = `
Yesu Naamam Sundara Naamam
Yesu Naamam Madhuram Madhuram
Junti Thenela Kante Madhuram
Paapamulanu Kshamiyinchu Naamam
Paapamulanu Tholaginchu Naamam
Swasthaparachunu Yesu Naamamu
Anni Naamamula Kanna Pai Naamamu
Ninna Nedu Ekareethiga Unna Naamamu (2)
Sundara Sundara Naamam – Yesuni Naamam (2)
||Yesu Naamam||

Advitheeya Naamam – Athishaya Naamam
Aaraadhinchu Naamam – Aarbhaatinchu Naamam (4)
Sundara Sundara Naamam – Yesuni Naamam (2)
||Yesu Naamam||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesu Naamam."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesu Naamam."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
