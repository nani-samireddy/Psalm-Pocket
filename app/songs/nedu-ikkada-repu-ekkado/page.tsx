import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nedu Ikkada Repu Ekkado."
}

export default function SongPage() {
  const teluguTitle = "నేడు ఇక్కడ రేపు ఎక్కడో"
  const englishTitle = "Nedu Ikkada Repu Ekkado."
  const teluguLyrics = `నేడు ఇక్కడ రేపు ఎక్కడో
తెలియని పయనం ఓ మానవా (2)
ఎప్పుడు పోవునో ఎవ్వరికి తెలియదు
ఎక్కడ ఆగునో ఎవరూ ఎరుగరు (2)
||నేడు||

నీవు వచ్చినప్పుడు ఏమి తేలేదులే
నీవు పోయేటప్పుడు నీతో ఏమి రాదులే (2)
నీవు ఉన్నప్పుడే యేసు ప్రభుని నమ్ముకో (2)
నమ్ముకుంటే నీవు మోక్షమునకు పోదువు
||నేడు||

అది నాది ఇది నాదని అదిరి పడతావు
చివరికి ఏది రాదు నీ వెంట (2)
దిగంబరిగానే నీవు పుడతావు
దిగంబరిగానే నీవు వెళతావు (2)
||నేడు||


`
  const englishLyrics = `Nedu Ikkada Repu Ekkado
Theliyani Payanam O Maanavaa (2)
Eppudu Povuno Evvariki Theliyadu
Ekkada Aaguno Evaroo Erugaru (2)
||Nedu||

Neevu Vachchinappudu Emi Theledule
Neevu Poyetappudu Neetho Emi Raadule (2)
Neevu Unnappude Yesu Prabhuni Nammuko (2)
Nammukunte Neevu Mokshamunaku Poduvu
||Nedu||

Adi Naadani Idi Naadani Adiri Padathaavu
Chivariki Edi Raadu Nee Venta (2)
Digambarigaane Neevu Pudathaavu
Digambarigaane Neevu Velathaavu (2)
||Nedu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nedu Ikkada Repu Ekkado."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nedu Ikkada Repu Ekkado."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
