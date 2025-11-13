
import Navbar from './components/Navbar'
import Home from './components/Home'
import HeroCard from './components/HeroCard'
import Pointer from './components/Pointer'
import HeroTwo from './components/HeroTwo'
import HeroThree from './components/HeroThree'
import Footer from './components/Footer'



const App = () => {



  return (
    <>




      <Pointer color='black' />
      <div className="flex flex-col">

        <Navbar />
        <Home />

        <div className='flex gap-10 justify-center'>
          <HeroCard firstContent={


            <video
              autoPlay
              loop
              muted
              playsInline
              src="https://cuberto.com/assets/projects/zelt/cover.mp4"
              alt="Zelt"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          }
            secondContent={
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  display: "grid",
                  placeItems: "center",
                  backgroundColor: "#fff"
                }}
              >
                <p style={{ fontFamily: "Arial, sans-serif", fontWeight: 400, fontSize: "4rem", color: "#111" }}>Zelt</p>
              </div>
            }
            gridSize={12}
            pixelColor='#fff'
            once={false}
            animationStepDuration={0.4}
            className="custom-pixel-card" />

          <HeroCard firstContent={
            <video
              autoPlay
              loop
              muted
              playsInline
              src="https://cuberto.com/assets/projects/daoway/cover.mp4"
              alt="Ferrumpipe"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          }
            secondContent={
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  display: "grid",
                  placeItems: "center",
                  backgroundColor: "#fff"
                }}
              >
                <p style={{ fontFamily: "Arial, sans-serif", fontWeight: 400, fontSize: "4rem", color: "#111" }}>Ferrumpipe</p>
              </div>
            }
            gridSize={12}
            pixelColor='#ffffff'
            once={false}
            animationStepDuration={0.4}
            className="custom-pixel-card" />
        </div>

        <HeroTwo />

        {/* <ImageMotion items={items} /> */}
        <HeroThree />



        <Footer />
      </div>
    </>
  )
}

export default App
