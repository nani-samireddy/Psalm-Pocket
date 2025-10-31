import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Manchi Snehithudaa."
}

export default function SongPage() {
  const teluguTitle = "మంచి స్నేహితుడా"
  const englishTitle = "Manchi Snehithudaa."
  const teluguLyrics = `
మంచి స్నేహితుడా మంచి కాపరివి (2)
అగాధ జలములలో నేను నడచినను
అరణ్య యానములో నేను తిరిగినను
నన్ను ఆదరించినావు ఓదార్చినావు
చేర దీసినావు కాపాడినావు (2)
నీకే ఆరాధన – నీకే ఆరాధన (2)
ఆరాధన ఆరాధన – ఆరాధన నీకే ఆరాధన (2)
తప్పిపోయిన నన్ను వెదకి రక్షించినావు
ఆశ్చర్యమైన నీ వెలుగులోనికి నన్ను పిలచుచున్నావు (2)
ఘనమైన పరిచర్యను నాకు దయచేసినావు
ప్రధాన కాపరిగా నన్ను నడిపించినావు
||ఆరాధన||

చెరలో ఉన్న నన్ను విడుదల చేసినావు
బంధింపబడియున్న నన్ను విముక్తి ప్రకటించినావు (2)
నాలో ఉన్న నిన్ను లోకానికి చూపినావు
నీలో ఉన్న నన్ను నీ సాక్షిగా నిలిపినావు
||ఆరాధన||

ఒంటరియైన నన్ను వేయిమందిగా చేసితివి
ఎన్నిక లేని నన్ను బలమైన జనముగా మార్చితివి (2)
నన్ను హెచ్చించినావు నా కొమ్ము పైకెత్తినావు (2)
||ఆరాధన||



`
  const englishLyrics = `
Manchi Snehithudaa Manchi Kaaparivi (2)
Agaadha Jalamulalo Nenu Nadachinanu
Aranya Yaanamulo Nenu Thiriginanu
Nannu Aadarinchinaavu Odaarchinaavu
Chera Dessinaavu Kaapaadinaavu (2)
Neeke Aaraadhana – Neeke Aaraadhana (2)
Aaraadhana Aaraadhana
Aaraadhana Neeke Aaraadhana (2)
Thappipoyina Nannu Vedaki Rakshinchinaavu
Aascharyamaina Nee Veluguloniki Nannu Pilachuchunnaavu (2)
Ghanamaina Paricharyanu Naaku Dayachesinaavu
Pradhaana Kaaparigaa Nannu Nadipinchinaavu
||Aaraadhana||

Cheralo Unna Nannu Vidudala Chesinaavu
Bandhimpabadiyunna Nannu Vimukthi Prakatinchinaavu (2)
Naalo Unna Ninnu Lokaaniki Choopinaavu
Neelo Unna Nannu Nee Saakshigaa Nilipinaavu
||Aaraadhana||

Ontariyaina Nannu Veyimandiga Chesithivi
Ennika Leni Nannu Balamaina Janamuga Maarchithivi (2)
Nannu Hechchinchinaavu Naa Kommu Paiketthinaavu (2)
||Aaraadhana||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Manchi Snehithudaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Manchi Snehithudaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
