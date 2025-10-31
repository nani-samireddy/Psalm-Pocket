import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Thoorpu Diku Chukka Butte."
}

export default function SongPage() {
  const teluguTitle = "తూర్పు దిక్కు చుక్క బుట్టె"
  const englishTitle = "Thoorpu Diku Chukka Butte."
  const teluguLyrics = `తూర్పు దిక్కు చుక్క బుట్టె
మేరమ్మా – ఓ మరియమ్మా (2)
చుక్కను జూచి మేము వచ్చినాము
మొక్కి పోవుటకు (2)
||తూర్పు దిక్కు||

బెత్లెహేము పురము లోని బాలుడమ్మా
గొప్ప బాలుడమ్మా (2)
మన పాపముల బాప పుట్టెనమ్మా
మహిమవంతుడమ్మా (2)
||తూర్పు దిక్కు||

పశువుల పాకలోని బాలుడమ్మా
పాపరహితుడమ్మా (2)
పాపంబు బాపను పుట్టెనమ్మా
సత్యవంతుడమ్మా (2)
||తూర్పు దిక్కు||

బంగారం సాంబ్రాణి బోళం తెచ్చినాము
బాల యేసు నొద్దకు (2)
బంగారు పాదముల మ్రొక్కెదము
బహుగ పాడెదము (2)
||తూర్పు దిక్కు||


`
  const englishLyrics = `Thoorpu Diku Chukka Butte
Merammaa – O Mariyamma (2)
Chukkanu Joochi Memu Vachchinaamu
Mokki Povutaku (2)
||Thoorpu Diku||

Bethlehemu Puramu Loni
Baaludamma – Goppa Baaludamma (2)
Mana Paapamula Baapa Puttenamma
Mahimavanthudamma (2)
||Thoorpu Diku||

Pashuvula Paakaloni
Baaludamma – Paaparahithudamma (2)
Paapambu Baapanu Puttenamma
Sathyavanthudamma (2)
||Thoorpu Diku||

Bangaaram Saambraani Bolam
Thechchinaamu – Baala Yesu Noddaku (2)
Bangaaru Paadamula Mrokkedamu
Bahuga Paadedamu (2)
||Thoorpu Diku||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Thoorpu Diku Chukka Butte."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Thoorpu Diku Chukka Butte."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
