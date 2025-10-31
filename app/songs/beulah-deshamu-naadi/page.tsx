import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Beulah Deshamu Naadi."
}

export default function SongPage() {
  const teluguTitle = "బ్యూలా దేశము నాది"
  const englishTitle = "Beulah Deshamu Naadi."
  const teluguLyrics = `బ్యూలా దేశము నాది
సుస్థిరమైన పునాది (2)
కాలము స్థలము లేనిది (2)
సుందర పురము – నందనవనము (2)
||బ్యూలా||

స్పటిక నది తీరము నాది
అన్నిటిలో ఘనం అనాది (2)
అపశ్రుతి లేని రాగములు (2)
అలరెడు పురము యేసుని వరము (2)
||బ్యూలా||

జీవ వృక్ష ఫల సాయము నాది
దేవుని మహిమ స్పర్శ వేది (2)
మరణం బాధే లేనిది (2)
అమరుల పురము మంగళకరము (2)
||బ్యూలా||


`
  const englishLyrics = `Beulah Deshamu Naadi
Susthiramaina Punaadi (2)
Kaalamu Sthalamu Lenidi (2)
Sundara Puramu – Nadanavanamu (2)
||Beulah||

Spatika Nadi Theeramu Naadi (2)
Annitilo Ghanam Anaadi (2)
Apashruthi Leni Raagamulu (2)
Alaredu Puramu Yesuni Varamu (2)
||Beulah||

Jeeva Vruksha Phala Saayamu Naadi (2)
Devuni Mahima Sparsha Vedi (2)
Maranam Baadhe Lenidi (2)
Amarula Puramu Mangalakaramu (2)
||Beulah||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Beulah Deshamu Naadi."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Beulah Deshamu Naadi."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
