import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Khaamosh Raatho Ki."
}

export default function SongPage() {
  const teluguTitle = "ఖామోష్ రాతో కి "
  const englishTitle = "Khaamosh Raatho Ki."
  const teluguLyrics = `ఖామోష్ రాతో కి తండీ హవాఓ సే
ఆయీ ఫరిష్తో కి మీతి ఆవాజ్
పైదా హువా పైదా హువా (2)
ముక్తి దాతా హమారా పైదా హువా
తారన్ హరా హమారా పైదా హువా
||ఖామోష్||

ఫరిష్తో నే ఆకే జమీన్ పే
గడరియో కో దియా ఇషారా
పైదా హువా హై ముంజి జో
మిలేగా తుమ్హే ఏక్ గోశాలా (2)
చర్వాహో నే భీ ఉస్కో సజ్దా కియా (2)
||ఖామోష్||

దేఖో వో పురబ్ దిశా సే
ఆయే థె తారే కె పీచే
మజూశి భీ సర్ కో ఝుకాకే
శిక్షక్ యీషు కో హీ మానే (2)
బుద్ధిమానో నే భీ ఉస్కో సజ్దా కియా (2)
||ఖామోష్||


`
  const englishLyrics = `Khaamosh Raatho Ki Thandi Hawaao Se
Aayi Farishton Ki Meethi Aawaaz
Paidaa Huaa Paidaa Huaa (2)
Mukthi Daathaa Hamaaraa Paidaa Huaa
Thaaranharaa Hamaaraa Paidaa Huaa
||Khaamosh||

Farishton Ne Aake Zameen Pe
Gadariyon Ko Diyaa Ishaaraa
Paidaa Huaa Hai Munji Jo
Milegaa Tumhe Ek Goshaalaa (2)
Charwaahon Ne Bhi Usko Sajdaa Kiyaa (2)
||Khaamosh||

Dekho Wo Purab Dishaa Se
Aaye The Thaare Ke Peeche
Majushi Bhi Sar Ko Jhukaake
Shikshak Yeshu Ko Hi Maane (2)
Buddhimaano Ne Bhi Usko Sajdaa Kiyaa (2)
||Khaamosh||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Khaamosh Raatho Ki."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Khaamosh Raatho Ki."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
