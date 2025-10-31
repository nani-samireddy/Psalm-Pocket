import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Vesaarina Manase."
}

export default function SongPage() {
  const teluguTitle = "వేసారిన మనసే"
  const englishTitle = "Vesaarina Manase."
  const teluguLyrics = `వేసారిన మనసే ఊగెనే
చేజారిన స్ధితికి చేరెనే
యే గాయమైన మానదే
నాకున్న బలము చాలదే (2)
వినిపించు యేసు నీ స్వరం
నడిపించు నీతో అనుక్షణం
||వేసారిన||

కోరినాను శ్రేయమైన నీ ప్రేమనే
తాళలేను లేసమైన నీ కోపమే
భారము మోపకే లోపమూ చూడకే
ఎన్నడు నీ కృప దూరము చేయకే
||వేసారిన||

వాడిపోదు శ్రేష్టమైన ఈ బంధమే
వీడిపోదు ఆదరించే నీ స్నేహమే
తోడుగా ఉండునే – త్రోవను చూపునే
చేకటి కమ్మినా క్షేమము పంపునే
||వేసారిన||


`
  const englishLyrics = `Vesaarina Manase Oogene
Chejaarina Sthithiki Cherene
Ye Gaayamaina Maanade
Naakunna Balamu Chaalade (2)
Vinipinchu Yesu Nee Swaram
Nadipinchu Neetho Anukshanam
||Vesaarina||

Korinaanu Shreyamaina Nee Premane
Thaalalenu Lesamaina Nee Kopame
Bhaaramu Mopake Lopamu Choodake
Ennadu Nee krupa Dooramu Cheyake
||Vesaarina||

Vaadipodu Shrestamaina Ee Bandhame
Veedipodu Aadarinche Nee Snehame
Thodugaa Undune – Throvanu Choopune
Cheekati Kamminaa kshemamu Pampune
||Vesaarina||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Vesaarina Manase."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Vesaarina Manase."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
