import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Shaashwatha Krupanu."
}

export default function SongPage() {
  const teluguTitle = "శాశ్వత కృపను"
  const englishTitle = "Shaashwatha Krupanu."
  const teluguLyrics = `శాశ్వత కృపను నేను తలంచగా
కానుకనైతిని నీ సన్నిధిలో (2)
||శాశ్వత||

నా హృదయమెంతో జీవముగల దేవుని
దర్శింప ఆనందముతో కేక వేయుచున్నది (2)
నా దేహమెంతో నీకై ఆశించే (2)
||శాశ్వత||

దూతలు చేయని నీ దివ్య సేవను
ధూళినైన నాకు చేయ కృపనిచ్చితివే (2)
ధూపార్తిని చేపట్టి చేసెద (2)
||శాశ్వత||

భక్తిహీనులతో నివసించుటకంటెను
నీ మందిరావరణములో ఒక్కదినము గడుపుట (2)
వేయిదినాల కంటే శ్రేష్టమైనది (2)
||శాశ్వత||

సీయోను శిఖరాన సిలువ సితారతో
సింహాసనము ఎదుట క్రొత్త పాట పాడెద (2)
సీయోను రారాజువు నీవేగా (2)
||శాశ్వత||

నూతనమైన ఈ జీవ మార్గమందున
నూతన జీవము ఆత్మాభిషేకమే (2)
నూతన సృష్టిగా నన్ను మార్చెను (2)
||శాశ్వత||


`
  const englishLyrics = `Shaashwatha Krupanu Nenu Thalanchagaa
Kaanukanaithini Nee Sannidhilo (2)
||Shaashwatha||

Naa Hrudayamentho Jeevamugala Devuni
Darshimpa Aanandamutho Keka Veyuchunnadi (2)
Naa Dehamentho Neekai Aashinche (2)
||Shaashwatha||

Doothalu Cheyani Nee Divya Sevanu
Dhoolinaina Naaku Cheya Krupanichchithive (2)
Dhoopaarthini Chepatti Chesedaa (2)
||Shaashwatha||

Bhakthiheenulatho Nivasinchutakantenu
Nee Mandiraavaranamulo Okkadinamu Gaduputa (2)
Veyidinaala Kante Shreshtamainadi (2)
||Shaashwatha||

Seeyonu Shikharaana Siluva Sithaaratho
Simhaasanamu Eduta Kroththa Paata Paadeda (2)
Seeyonu Raaraajuvu Neevegaa (2)
||Shaashwatha||

Noothanamaina Ee Jeeva Maargamanduna
Noothana Jeevamu Aathmaabhishekame (2)
Noothana Srushtigaa Nannu Maarchenu (2)
||Shaashwatha||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Shaashwatha Krupanu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Shaashwatha Krupanu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
