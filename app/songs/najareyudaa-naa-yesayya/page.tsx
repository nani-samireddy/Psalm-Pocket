import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Najareyudaa Naa Yesayya."
}

export default function SongPage() {
  const teluguTitle = "నజరేయుడా నా యేసయ్య"
  const englishTitle = "Najareyudaa Naa Yesayya."
  const teluguLyrics = `నజరేయుడా నా యేసయ్య
ఎన్ని యుగాలకైనా
ఆరాధ్య దైవము నీవేనని
గళమెత్తి నీ కీర్తి నే చాటెద
||నజరేయుడా||

ఆకాశ గగనాలను నీ జేనతో కొలిచితివి (2)
శూన్యములో ఈ భూమిని
వ్రేలాడదీసిన నా యేసయ్య (2)
నీకే వందనం నీకే వందనం (2)
||నజరేయుడా||

అగాధ సముద్రాలకు నీవే ఎల్లలు వేసితివి (2)
జలములలోబడి నే వెళ్ళినా
నన్నేమి చేయవు నా యేసయ్యా (2)
నీకే వందనం నీకే వందనం (2)
||నజరేయుడా||

సీయోను శిఖరాగ్రము నీ సింహాసనమాయెనా (2)
సీయోనులో నిను చూడాలని
ఆశతో ఉన్నాను నా యేసయ్యా (2)
నీకే వందనం నీకే వందనం (2)
||నజరేయుడా||


`
  const englishLyrics = `Najareyudaa Naa Yesayya
Enni Yugaalakainaa
Aaraadhya Daivamu Neevenani
Galameththi Nee Keerthi Ne Chaateda
||Najareyudaa||

Aakaasha Gaganaalanu Nee Jenatho Kolichithivi (2)
Shoonyamulo Ee Bhoomini
Vrelaadadeesina Naa Yesayya (2)
Neeke Vandanam Neeke Vandanam (2)
||Najareyudaa||

Agaadha Samudraalaku Neeve Ellalu Vesithivi (2)
Jalamulalobadi Ne Vellinaa
Nannemi Cheyavu Naa Yesayyaa (2)
Neeke Vandanam Neeke Vandanam (2)
||Najareyudaa||

Seeyonu Shikharaagramu Nee Simhaasanamaayenaa (2)
Seeyonulo Ninu Choodaalani
Aashatho Unnaanu Naa Yesayyaa (2)
Neeke Vandanam Neeke Vandanam (2)
||Najareyudaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Najareyudaa Naa Yesayya."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Najareyudaa Naa Yesayya."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
