import { useState } from 'react'
import './App.css'
import Hotwheels1 from './assets/hotwheels1.jpg'
import Hotwheels2 from './assets/hotwheels2.jpg'
import Hotwheels3 from './assets/hotwheels3.jpg'
import LogoPuma from './assets/logo-puma-branco.png'
import LogoInsta from './assets/instagram.svg'
import LogoDiscord from './assets/discord.svg'
import LogoWhats from './assets/whatsapp.svg'
import Slider1 from './assets/slider1.jpg'
import Slider2 from './assets/slider2.jpg'
import Slider3 from './assets/slider3.jpg'
import Slider4 from './assets/slider4.jpg'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules'
import 'swiper/css';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <main>
        <header>
          {/* Aqui fica o SLIDER */}  
          <Swiper
            modules={[Autoplay]}
            spaceBetween={0}
            slidesPerView={1}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            loop={true}
            className="mySwiper"
          >
            <SwiperSlide>
              <img src={Slider1} alt="" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={Slider2} alt="" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={Slider3} alt="" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={Slider4} alt="" />
            </SwiperSlide>
          </Swiper>
        </header>
        <section className="produtos">
          
          {/* Card 1 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={Hotwheels1} alt="" className="img-card"/>
              <h2>Kanye west - My bautiful dark twisted fantasy</h2>
              <p className="desc">Obra-prima do rap, com produção grandiosa e faixas icônicas como Power e Runaway.</p>
              <p className="classificacao"> <span>★ ★ ★ ★ ★ </span> (2356)</p>
              <p className="preco">R$ 589,00</p>
              <p className="off">- 14%</p>
            </div>
          </a>

          {/* Card 2 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={Hotwheels2} alt="" className="img-card"/>
              <h2>The weeknd -  Hurry Up Tomorrow</h2>
              <p className="desc">Álbum duplo de synthpop atmosférico, com o hit Midnight City e climas cinematográficos.</p>
              <p className="classificacao"> <span>★ ★ ★ ☆ ☆</span> (435)</p>
              <p className="preco">R$ 423,99</p>
              <p className="off">- 43%</p>
            </div>
          </a>

          {/* Card 3 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={Hotwheels3} alt="" className="img-card"/>
              <h2>Kendrick Lamar - Mr. Morale & The Big Steppers</h2>
              <p className="desc">Disco duplo intenso e reflexivo, marcado por faixas como N95 e Mother I Sober.</p>
              <p className="classificacao"> <span>★ ★ ★ ★ ☆ </span> (194)</p>
              <p className="preco">R$ 663,61</p>
              <p className="off">- 3%</p>
            </div>
          </a>

        </section>
        <section className="destaque">

          <iframe src="https://www.youtube.com/embed/Bm5iA4Zupek?Aautoplay=1&mute=1&controls=0&loop=1&playlist=Bm5iA4Zupek&Amodestbranding=1&showinfo=0" frameborder="0" allow="autoplay; fullscreen"></iframe>

        </section>

        <footer>

          <img src={LogoPuma} alt="" className="logo-footer" />

          <div className="social-footer">
            <div className="icon-social">
              <a href="https://www.instagram.com/pumabrasil/" target="_blank">
                <img src={LogoInsta} alt="" className="instagram" />
              </a>
            </div>
            <div className="icon-social">
              <a href="https://discord.com/invite/puma" target="_blank">
                <img src={LogoDiscord} alt="" className="discord" />
              </a>
            </div>
            <div className="icon-social">
              <a href="https://web.whatsapp.com/" target="_blank">
                <img src={LogoWhats} alt="" className="whatsapp" />
              </a>
            </div>
          </div>

        </footer>
      </main>
    </>
  )
}

export default App
