import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Athyunnatha Simhaasanamupai."
}

export default function SongPage() {
  const teluguTitle = "అత్యున్నత సింహాసనముపై"
  const englishTitle = "Athyunnatha Simhaasanamupai."
  const teluguLyrics = `అత్యున్నత సింహాసనముపై – ఆసీనుడవైన దేవా
అత్యంత ప్రేమా స్వరూపివి నీవే
ఆరాధింతును నిన్నే (2)
ఆహాహా.. హల్లెలూయా – ఆహాహా.. హల్లెలూయా (3)
ఆహాహా.. హల్లెలూయా – ఆహాహా.. ఆమెన్
ఆశ్చర్యకరుడా స్తోత్రం
ఆలోచనకర్త స్తోత్రం
బలమైన దేవా నిత్యుడవగు తండ్రి
సమాధాన అధిపతి స్తోత్రం (2)
||ఆహాహా||

కృపా సత్య సంపూర్ణుడా స్తోత్రం
కృపతో రక్షించితివే స్తోత్రం
నీ రక్తమిచ్చి విమోచించినావు
నా రక్షణకర్త స్తోత్రం (2)
||ఆహాహా||

స్తుతులపై ఆసీనుడా స్తోత్రం
సంపూర్ణుడా నీకు స్తోత్రం
మా ప్రార్థనలు ఆలకించువాడా
మా ప్రధాన యాజకుడా స్తోత్రం (2)
||ఆహాహా||

మృత్యుంజయుడా స్తోత్రం
మహాఘనుడా స్తోత్రం
మమ్మును కొనిపోవ త్వరలో రానున్న
మేఘ వాహనుడా స్తోత్రం (2)
||ఆహాహా||

ఆమెన్ అనువాడా స్తోత్రం
అల్ఫా ఒమేగా స్తోత్రం
అగ్ని జ్వాలలవంటి కన్నులు గలవాడా
అత్యున్నతుడా స్తోత్రం (2)
||ఆహాహా||


`
  const englishLyrics = `Athyunnatha Simhaasanamupai – Aaseenudavaina Devaa
Athyantha Premaa Swaroopivi Neeve
Aaraadhinthunu Ninne (2)
Aahaahaa.. Hallelujah – Aahaahaa.. Hallelujah (3)
Aahaahaa.. Hallelujah – Aahaahaa.. Aamen
Aascharyakarudaa Sthothram
Aalochanakarthaa Sthothram
Balamaina Devaa Nithyudavagu Thandri
Samaadhaana Adhipathi Sthothram (2)
||Aahaahaa||

Krupaa Sathya Sampoornudaa Sthothram
Krupatho Rakshinchithive Sthothram
Nee Rakthamichchi Vimochinchinaavu
Naa Rakshanakartha Sthothram (2)
||Aahaahaa||

Sthuthulapai Aaseenudaa Sthothram
Sampoornudaa Neeku Sthothram
Maa Praarthanalu Aalakinchuvaadaa
Maa Pradhaana Yaajakudaa Sthothram (2)
||Aahaahaa||

Mruthyunjayudaa Sthothram
Mahaaghanudaa Sthothram
Mammunu Konipova Thvaralo Raanunna
Megha Vaahanudaa Sthothram (2)
||Aahaahaa||

Aamen Anuvaadaa Sthothram
Alphaa Omegaa Sthothram
Agni Jvaalalavanti Kannulu Galavaadaa
Athyunnathudaa Sthothram (2)
||Aahaahaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Athyunnatha Simhaasanamupai."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Athyunnatha Simhaasanamupai."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
