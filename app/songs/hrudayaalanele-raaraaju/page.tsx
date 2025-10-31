import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Hrudayaalanele Raaraaju."
}

export default function SongPage() {
  const teluguTitle = "హృదయాలనేలే రారాజు"
  const englishTitle = "Hrudayaalanele Raaraaju."
  const teluguLyrics = `హృదయాలనేలే రారాజు యేసువా
అధరాలపై నీ పేరే కదలాడుతుండగా (2)
నీ కొరకే నేను జీవింతును
నా జీవితమంతా అర్పింతును
||హృదయాల||

నా ప్రియులే శతృవులై నీచముగా నిందించి
నన్నెంతో తూలనాడి నా చేయి వీడగా (2)
నా దరికి చేరి నన్ను ప్రేమించినావా
నన్నెంతో ఆదరించి కృప చూపినావా
నా హృదయనాథుడా నా యేసువా
నా ప్రాణప్రియుడా క్రీస్తేసువా
||హృదయాల||

నీ హృదయ లోగిలిలోన నను చేర్చు నా ప్రియుడా
నీ ప్రేమ కౌగిలిలోన నను దాచు నా విభుడా (2)
పరలోక మార్గాన నడిపించు నా ప్రభు
అరణ్య యాత్రలోన నిన్నానుకొందును
అతిలోక సుందరుడా శ్రీ యేసువా
రాజాధిరాజా ఘన యేసువా
||హృదయాల||


`
  const englishLyrics = `Hrudayaalanele Raaraaju Yesuvaa
Adharaalapai Nee Pere Kadalaaduthundagaa (2)
Nee Korake Nenu Jeevinthunu
Naa Jeevithamanthaa Arpinthunu
||Hrudayaala||

Naa Priyule Shathruvulai Neechamugaa Nindinchi
Nannentho Thoolanaadi Naa Cheyi Veedagaa (2)
Naa Dariki Cheri Nannu Preminchinaavaa
Nannentho Aadarinchi Krupa Choopinaavaa
Naa Hrudayanaathudaa Naa Yesuvaa
Naa Praanapriyudaa Kreesthesuvaa
||Hrudayaala||

Nee Hrudaya Logililona Nanu Cherchu Naa Priyudaa
Nee Prema Kougililona Nanu Daachu Naa Vibhudaa (2)
Paraloka Maargaana Nadipinchu Naa Prabhu
Aranya Yaathralona Ninnaanukondunu
Athiloka Sundarudaa Shree Yesuvaa
Raajaadhiraajaa Ghana Yesuvaa
||Hrudayaala||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Hrudayaalanele Raaraaju."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Hrudayaalanele Raaraaju."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
