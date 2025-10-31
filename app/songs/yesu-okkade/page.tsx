import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesu Okkade."
}

export default function SongPage() {
  const teluguTitle = "యేసు ఒక్కడే"
  const englishTitle = "Yesu Okkade."
  const teluguLyrics = `యేసు ఒక్కడే ఈ లోక రక్షకుడు
క్రీస్తు ఒక్కడే సజీవ దేవుడు – (2)
నమ్మదగిన దేవుడు రక్షించే దేవుడు (2)
ప్రాణ మిత్రుడు మనతో ఉండే దేవుడు
హల్లెలూయా హల్లెలూయా
హల్లెలూయా హల్లెలూయా (2)
||యేసు||

పరలోక తండ్రికి ప్రియమైన పుత్రుడు
కన్య మరియ గర్భాన జన్మించిన రక్షకుడు (2)
||హల్లెలూయా||

దేవుని చెంతనున్న ఆదిలోన వాక్యము
ఈ భువిలో వెలసిన మానవ రూపము (2)
||హల్లెలూయా||


`
  const englishLyrics = `Yesu Okkade Ee Loka Rakshakudu
Kreesthu Okkade Sajeeva Devudu – (2)
Nammadagina Devudu Rakshinche Devudu (2)
Praana Mithrudu Manatho Unde Devudu
Hallelooyaa Hallelooyaa
Hallelooyaa Hallelooyaa (2)
||Yesu||

Paraloka Thandirki Priyamina Puthrudu
Kanya Mariya Garbhaana Janminchina Rakshakudu (2)
||Hallelooyaa||

Devuni Chenthanunna Aadilona Vaakyamu
Ee Bhuvilo Velasina Maanava Roopamu (2)
||Hallelooyaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesu Okkade."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesu Okkade."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
