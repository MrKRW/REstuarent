import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { ScrollControls } from '@react-three/drei'
import Experience from './components/Experience'
import Overlay from './components/Overlay'

function App() {
  return (
    <>
      <nav className="nav">
        <div className="nav-logo">龍 DRAGON</div>
        <ul className="nav-links">
          <li>Menu</li>
          <li>About</li>
          <li>Gallery</li>
          <li>Reserve</li>
        </ul>
      </nav>

      <Canvas shadows camera={{ position: [0, 0, 8], fov: 45 }}>
        <color attach="background" args={['#050202']} />
        <fog attach="fog" args={['#050202', 8, 20]} />
        <Suspense fallback={null}>
          <ScrollControls pages={5} damping={0.2}>
            <Experience />
            <Overlay />
          </ScrollControls>
        </Suspense>
      </Canvas>
    </>
  )
}

export default App
