import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Sthuthi Neeke Yesu Raajaa."
}

export default function SongPage() {
  const teluguTitle = "స్తుతి నీకే యేసు రాజా"
  const englishTitle = "Sthuthi Neeke Yesu Raajaa."
  const teluguLyrics = `స్తుతి నీకే యేసు రాజా
మహిమ నీకే యేసు రాజా
స్తోత్రం నీకే యేసు రాజా
ఘనత నీకే యేసు రాజా
హోసన్నా హోసన్నా హల్లెలూయా హోసన్నా (2)
(యేసు) రాజులకు రాజు ప్రభువులకు ప్రభువు
త్వరలోనే రానున్నాడు
నిత్యజీవమును మన అందరికిచ్చి
పరలోకం తీసుకెళ్తాడు (2)
హోసన్నా హోసన్నా హల్లెలూయా హోసన్నా (2)
||స్తుతి||

మధ్యాకాశములో ప్రభువును కలిసెదము
పరిశుద్ధుల విందులో పాలునొందెదము (2)
పరిశుద్ధుడు పరిశుద్ధుడు అనుచు (2)
తేజోవాసులతో స్తుతియింతుము
||హోసన్నా||

సంతోష గానాలతో ఉత్సాహించి పాడెదము
క్రొత్త కీర్తనతో రారాజును ఘనపరచెదము (2)
శ్రమలైనా శోధనలెదురైనా (2)
ఆర్భాటముతో సన్నుతింతుము
||హోసన్నా||


`
  const englishLyrics = `Sthuthi Neeke Yesu Raajaa
Mahima Neeke Yesu Raajaa
Sthothram Neeke Yesu Raajaa
Ghanatha Neeke Yesu Raajaa
Hosannaa Hosannaa Hallelooyaa Hosannaa (2)
(Yesu) Raajulaku Raaju Prabhuvulaku Prabhuvu
Thvaralone Raanunnaadu
Nithyajeevamunu Mana Andarikichchi
Paralokam Theesukelthaadu (2)
Hosannaa Hosannaa Hallelooyaa Hosannaa (2)
||Sthuthi||

Madhyaakaashamulo Prabhuvunu Kalisedamu
Parishuddhula Vindulo Paalunondedamu (2)
Parishuddhudu Parishuddhudu Anuchu (2)
Thejovaasulatho Sthuthiyinthumu
||Hosannaa||

Santhosha Gaanaalatho Uthsahinchi Paadedamu
Krottha Keerthanatho Raaraajunu Ghanaparachedamu (2)
Shramalainaa Shodhanaledurainaa (2)
Aarbhaatamutho Sannuthinthumu
||Hosannaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Sthuthi Neeke Yesu Raajaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Sthuthi Neeke Yesu Raajaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
