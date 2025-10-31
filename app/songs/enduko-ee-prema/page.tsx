import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Enduko Ee Prema."
}

export default function SongPage() {
  const teluguTitle = "ఎందుకో ఈ ప్రేమ"
  const englishTitle = "Enduko Ee Prema."
  const teluguLyrics = `
ఎందుకో ఈ ప్రేమ నన్నింతగ ప్రేమించెను
ఎందుకో ఈ జాలి నాపై కురిపించెను (2)
ఏ యోగ్యత లేని ఓటి కుండను
నీ పాత్రగ చేసి ఎన్నుకుంటివి (2)
ఎనలేని కృపనిచ్చితివి
||ఎందుకో||

నీ సన్నిధి పలుమార్లు నే వీడినానే
అయినా నీవు క్షమియించినావే
ఊహించని మేలులతో దీవించినావే
నా సంకటములను కదా తీర్చినవే (2)
ఏ యోగ్యత లేని దీనుడను
ఏమివ్వగలను నీ ప్రేమకు
(నా) సర్వం నీకే అర్పింతును – (2)
||ఎందుకో||

మా కొరకు బలి పశువై మరణించినావు
మా పాప శిక్ష తొలగించినావు
పలు విధముల శోధనలో తోడైనావు
ఏ కీడు రాకుండ మేము కాచినావు (2)
రుచి చూపినావు నీ ప్రేమను
ఆ ప్రేమలో నేను జీవింతును
నీవే నాకు ఆధారము  – (2)
||ఎందుకో||



`
  const englishLyrics = `
Enduko Ee Prema Nanninthaga Preminchenu
Enduko Ee Jaali Naapai Kuripinchenu (2)
Ae Yogyatha Leni Oti Kundanu
Nee Paathraga Chesi Ennukuntivi (2)
Enaleni Krupanichchithivi
||Enduko||

Nee Sannidhi Palumaarlu Ne Veedinaane
Ainaa Neevu Kshamiyinchinaave
Oohinchani Melulatho Deevinchinaave
Naa Sankatamulanu Kada Theerchinaave (2)
Ae Yogyatha Leni Deenudanu
Emivvagalanu Nee Premaku
(Naa) Sarvam Neeke Arpinthunu – (2)
||Enduko||

Maa Koraku Bali Pashuvai Maraninchinaavu
Maa Paapa Shiksha Tholaginchinaavu
Palu Vidhamula Shodhanalo Thodainaavu
Ae Keedu Raakunda Mamu Kaachinaavu (2)
Ruchi Choopinaavu Nee Premanu
Aa Premalo Nenu Jeevinthunu
Neeve Naaku Aadhaaramu – (2)
||Enduko||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Enduko Ee Prema."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Enduko Ee Prema."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
