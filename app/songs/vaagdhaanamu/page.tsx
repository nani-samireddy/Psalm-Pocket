import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Vaagdhaanamu."
}

export default function SongPage() {
  const teluguTitle = "వాగ్ధానము"
  const englishTitle = "Vaagdhaanamu."
  const teluguLyrics = `రాజుల రాజా ప్రభువుల ప్రభువా
నాతో ఉన్నవాడా
ఇచ్చిన మాట తప్పనివాడా
స్థిరపరచువాడా
భయపడను… నిలిచెదను…
నీ వాగ్ధానము దృఢపరచును – నిరంతరము
నీ కార్యములు సంపూర్ణము – పరిపూర్ణము
నీ వాక్యములు జీవమునిచ్చును – నెమ్మదినిచ్చును
భయపడను… నిలిచెదను…
నీ వాగ్ధానము దృఢపరచును – నిరంతరము
భయపడను… నిలిచెదను…
నీ వాగ్ధానము దృఢపరచును – నిరంతరము
నిరంతరము…
ఓ ఓ ఓ ఓ…
ఓ ఓ ఓ ఓ…
ఓ ఓ ఓ…
నీ చిత్తమే జరుగును
నీ సన్నిధే జయమిచ్చును (2)
నీ చిత్తమే జరుగును.. ఆమేన్.. ఆమేన్..
నీ సన్నిధే జయమిచ్చును.. ఆమేన్.. ఆమేన్.. (2)
అనుదినము నీ వాగ్ధానములో.. నే నడిచెదను (2)
భయపడను… నిలిచెదను…
నీ వాగ్ధానము దృఢపరచును – నిరంతరము
నిరంతరము…

`
  const englishLyrics = `Raajula Raajaa Prabhuvula Prabhuvaa
Naatho Unnavaadaa
Ichchina Maata Thappanivaadaa
Sthiraparachuvaadaa
Bhayapadanu… Nilichedanu…
Nee Vaagdhaanamu Dhrudaparachunu – Nirantharamu
Nee Kaaryamulu Sampoornamu – Paripoornamu
Nee Vaakyamulu Jeevamunichchunu – Nemmadinichchunu
Bhayapadanu… Nilichedanu…
Nee Vaagdhaanamu Dhrudaparachunu – Nirantharamu
Bhayapadanu… Nilichedanu…
Nee Vaagdhaanamu Dhrudaparachunu – Nirantharamu
Nirantharamu…
Oo Oo Oo Oo…
Oo Oo Oo Oo…
Oo Oo Oo…
Nee Chitthame Jarugunu
Nee Sannidhe Jayamichchunu (2)
Nee Chitthame Jarugunu.. Amen.. Amen..
Nee Sannidhe Jayamichchunu.. Amen.. Amen.. (2)
Anudinamu Nee Vaagdhaanamulo.. Ne Nadichedanu (2)
Bhayapadanu… Nilichedanu…
Nee Vaagdhaanamu Dhrudaparachunu – Nirantharamu
Nirantharamu…

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Vaagdhaanamu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Vaagdhaanamu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
