import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Thanuvu Naa Manasu."
}

export default function SongPage() {
  const teluguTitle = "నా తనువు నా మనసు"
  const englishTitle = "Naa Thanuvu Naa Manasu."
  const teluguLyrics = `నా తనువు నా మనసు
నా నైపుణ్యం నీ కొరకే
నా తలంపులు నా మాటలు
నా క్రియలు నీ కొరకే
నా ప్రయాసే కాదు
నీ కరుణతో నిలిచింది ఈ జీవితం
నీ నామం కీర్తించాలని
నీ బలం చూపించాలని
అందుకేగా నన్నిలలో నియమించితివి
నీ స్వరూపముగా
నీ శ్వాసతో నను సృజియించితివి
నీ మహిమగా నేనుండుటకు
నీతోనే జీవించుటకు (2)
అందుకేగా నన్నిలలో సృజియించితివి
అందుకేగా నన్నిలలో నియమించితివి
||నా తనువు||

గర్భ వాసమున లేనప్పుడే
నన్ను ప్రతిష్టించితివి
నీ వెలుగునే ప్రకాశించుటకు
నీ ప్రేమనే పంచుటకు (2)
అందుకేగా నన్నిలలో ప్రతిష్టించితివి
అందుకేగా నన్నిలలో నియమించితివి
||నా తనువు||


`
  const englishLyrics = `Naa Thanuvu Naa Manasu
Naa Naipunyam Nee Korake
Naa Thalampulu Naa Maatalu
Naa Kriyalu Nee Korake
Naa Prayaase Kaadu
Nee Karunatho Nilichindi Ee Jeevitham
Nee Naamam Keerthinchaalani
Nee Balam Choopinchaalni
Andukegaa Nannilalo Niyaminchithivi
Nee Swaroopamugaa
Nee Shwaasatho Nanu Srujiyinchithivi
Nee Mahimagaa Nenundutaku
Neethone Jeevinchutaku (2)
Andukegaa Nannilalo Srujiyinchithivi
Andukegaa Nannilalo Niyaminchithivi
||Naa Thanuvu||

Garbha Vaasamuna Lenappude
Nanu Prathishtinchithivi
Nee Velugune Prakaashinchutaku
Nee Premane Panchutaku (2)
Andukegaa Nannilalo Prathishtinchithivi
Andukegaa Nannilalo Niyaminchithivi
||Naa Thanuvu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Thanuvu Naa Manasu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Thanuvu Naa Manasu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
