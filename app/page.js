import ChicanoArt from './ChicanoArt'

export default function Home() {
  return (
    <main style={{
      width: '100vw',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#000',
      overflow: 'hidden'
    }}>
      <ChicanoArt />
    </main>
  )
}
