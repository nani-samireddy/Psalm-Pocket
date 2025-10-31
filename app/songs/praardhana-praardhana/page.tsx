import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Praardhana Praardhana."
}

export default function SongPage() {
  const teluguTitle = "ప్రార్ధన ప్రార్ధన"
  const englishTitle = "Praardhana Praardhana."
  const teluguLyrics = `
ప్రార్ధన ప్రార్ధన
ప్రభునితో సంభాషణ
ప్రార్ధనే ఊపిరి
ప్రార్ధనే కాపరి
||ప్రార్ధన||

కన్నీటి ఉపవాస ప్రార్ధన
సాతాను శక్తులపై విజయము (2)
విరిగి నలిగిన విజ్ఞాపన – ప్రార్ధన
జయము నొసగును జీవితములు
||ప్రార్ధన||

ఒలీవ కొండల ప్రార్ధన
స్వస్థత నొసగును వ్యాధి బాధలకు (2)
ప్రభువు నేర్పిన గెత్సేమనే ప్రార్ధన
ఆత్మల నొసగును సేవలో
||ప్రార్ధన||

సిలువలో నేర్పిన ప్రార్ధన
ప్రేమను నేర్పును బ్రతుకున (2)
సాతాను చొరను చోటు లేనిది
పాపమును దరి రానీయనిది
||ప్రార్ధన||



`
  const englishLyrics = `
Praardhana Praardhana
Prabhunitho Sambhaashana
Praardhane Oopiri
Praardhane Kaapari
||Praardhana||

Kanneeti Upavaasa Praardhana
Saathaanu Shakthulapai Vijayamu (2)
Virigi Naligina Vignaapana – Praardhana
Jayamu Nosagunu Jeevithamula
||Praardhana||

Oleeva Kondala Praardhana
Swasthatha Nosagunu Vyaadhi Baadhalaku (2)
Prabhuvu Nerpina Gethsemane Praardhana
Aathmala Nosagunu Sevalo
||Praardhana||

Siluvalo Nerpina Praardhana
Premanu Nerpunu Brathukuna (2)
Saathaanu Choranu Chotu Lenidi
Paapamunu Dari Raaneeyanidi
||Praardhana||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Praardhana Praardhana."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Praardhana Praardhana."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
