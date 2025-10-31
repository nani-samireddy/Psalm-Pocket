import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nee Krupa Chaalunu."
}

export default function SongPage() {
  const teluguTitle = "నీ కృప చాలును"
  const englishTitle = "Nee Krupa Chaalunu."
  const teluguLyrics = `నీ కృప చాలును
నీ ప్రేమ చాలును
నీవు నాకు తోడుంటే చాలును యేసు (2)
నీవు లేని జీవితం అంధకార బంధురం (2)
నీవు నాకు తోడుంటే చాలును యేసు (2)
శోధనలు ఎన్నియో వేదనలు ఎన్నియో
నన్ను కృంగదీయు సంకటములెన్నియో (2)
నీ ప్రేమ వర్షం నా స్థితిని మార్చెగా (2)
నా జీవితాంతము నీలోనే నిలిచెదన్
నా జీవితాంతము నీతోనే నడిచెదన్
నీవు నాకు తోడుంటే చాలును యేసు (2)
నా ప్రేమ గీతం – నా దీన ప్రార్ధన
నా హృదయ ఆలాపన అందుకో దేవా (2)
నిను పోలి నేను ఈ లోకమందు
నీ సాక్షిగాను నీ మహిమ చాటెదన్ (2)
నీ దివ్య వాక్యం ఈ జగాన చాటెదన్
నీ ఆత్మ అభిషేకం నాకు నొసగు దేవా (2)
నా ప్రేమ గీతం – నా దీన ప్రార్ధన
నా హృదయ ఆలాపన అందుకో దేవా (2)

`
  const englishLyrics = `Nee Krupa Chaalunu
Nee Prema Chaalunu
Neevu Naaku Thodunte Chaalunu Yesu (2)
Neevu Leni Jeevitham Andhakaara Bandhuram (2)
Neevu Naaku Thodunte Chaalunu Yesu (2)
Shodhanalu Enniyo Vedhanalu Enniyo
Nannu Krungadeeyu Sankatamulenniyo (2)
Nee Prema Varsham Naa Sthithini Maarchegaa (2)
Naa Jeevithaanthamu Neelone Nilichedhan
Naa Jeevithaanthamu Neethone Nadichedhan
Neevu Naaku Thodunte Chaalunu Yesu (2)
Naa Prema Geetham – Naa Dheena Praardhana
Naa Hrudaya Aalaapana Anduko Devaa (2)
Ninu Poli Nenu Ee Lokamandu
Nee Saakshigaanu Nee Mahima Chaatedhan (2)
Nee Divya Vaakyam Ee Jagaana Chaatedhan
Nee Aathma Abhishekam Naaku Nosagu Devaa (2)
Naa Prema Geetham – Naa Dheena Praardhana
Naa Hrudaya Aalaapana Anduko Devaa (2)

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nee Krupa Chaalunu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nee Krupa Chaalunu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
