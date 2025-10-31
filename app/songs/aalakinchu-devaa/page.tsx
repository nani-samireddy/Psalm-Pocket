import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Aalakinchu Devaa."
}

export default function SongPage() {
  const teluguTitle = "ఆలకించు దేవా"
  const englishTitle = "Aalakinchu Devaa."
  const teluguLyrics = `ఆలకించు దేవా స్తోత్రాలాపన
ఆత్మతో సత్యముతో ఆరాధించెదం
హల్లెలూయ హల్లెలూయ హల్లెలూయ
నీవు చేసిన మేళ్లను తలచి
మహిమ పరచెదము నిరంతరం
కృతజ్ఞత స్తుతులర్పించెదమ్
కరతాళ ధ్వనులతో స్వరమెత్తి స్తోత్రములతో
సంగీత నాధములతో గళమెత్తి గానం చేసేదము
నశించు జనులను రక్షింపను
సిలువలో రక్తము కార్చితివా
నజరేయుడ నిజ రక్షకుడా
రక్షణ ఆనందము స్వస్థత సంతోషము
శాంతి సమాధానము మా ప్రజలకు దయచేయుమా
ప్రతి విషయములో ప్రార్ధించెద౦
ప్రతి రోజు ఇల ప్రార్ధించెదం
ప్రజలందరికై ప్రార్ధించెదం
ప్రార్ధననాలించు దేవా పరిస్థితులు మార్చు దేవా
ప్రార్ధన చేసెదం విజ్ఞాపన చేసెదం

`
  const englishLyrics = `Aalakinchu Devaa Sthothraalaapana
Aathmatho Sathyamutho Aaraadhinchedam
Hallelooya Hallelooya Hallelooya
Neevu Chesina Mellanu Thalachi
Mahima Parachedamu Nirantharamu
Kruthagnatha Sthuthularpinchedam
Kara Thaala Dhwanulatho Swarametthi Sthothramulatho
Sangeetha Naadamulatho Galametthi Gaanam Chesedamu
Nashinchuh Janulanu Rakshimpanu
Siluvalo Rakthamu Kaarchithivaa
Najareyuda Nija Rakshakudaa
Rakshana Aanandamu Swasthatha Santhoshamu
Shaanthi Samaadhanamu Maa Prajalaku Dayacheyumaa
Prathi Vishayamulo Praardhinchedam
Prathi Roju Ila Praardhinchedam
Prajalandarikai Praardhinchedam
Praardhanaalinchu Devaa Paristhithulu Maarchu Devaa
Praardhana Chesedam Vignaapana Chesedam

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Aalakinchu Devaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Aalakinchu Devaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
