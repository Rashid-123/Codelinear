import Navbar from './components/Navbar';
import Hero from './components/hero/Hero';
import Frame13 from './components/frame13/Frame13';
import Frame12 from './components/frame12/Frame12';
import Frame80 from './components/frame80/Frame80';
import Frame82 from './components/frame82/Frame82';
import Frame79 from './components/frame79/Frame79';
import Frame40 from './components/frame40/Frame40';
import Frame41 from './components/frame41/Frame41';
import Frame43 from './components/frame43/Frame43';
import Frame42 from './components/frame42/Frame42';
function App() {

  return (
    <main className='overflow-hidden' >
      <Navbar />
      <Hero />
      <Frame13 />
      <div className='h-[0.1px] bg-black opacity-40'></div>
      <Frame12 />
      <Frame80 />
      <div className='h-[0.1px] bg-black opacity-40'></div>
      <Frame82 />
      <Frame79 />
      <Frame40 />
      <div className='h-[0.1px] bg-black opacity-40'></div>
      <Frame41 />
      <div className='h-[0.1px] bg-black opacity-40'></div>
      <Frame43 />
      <div className='h-[0.1px] bg-black opacity-40'></div>
      <Frame42 />
    </main>
  )
}

export default App
