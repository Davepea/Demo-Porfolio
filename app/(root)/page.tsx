import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const ProductsImage = [
    {
      name:"The Canvas Tee",
      descr:`Not every canvas hangs on a wall — some are worn.
      This oversized tee is made from premium cotton and screen-printed with one of my original pieces, “Breath Between Colors.”
      It’s soft, expressive, and slightly chaotic — just like the art that inspired it.

      Wear it loose. Wear it loud.
      Let your outfit tell a story before you even say a word.`
      ,
      src:"https://i.pinimg.com/736x/3e/a1/b8/3ea1b879d70750e44fbf64914180f56b.jpg",
      tag:"New"
    },
    {
      name:"Stillness in Motion",
      descr:`A reflection of the calm that hides inside chaos.
This piece was painted on one of those days when silence said more than words could.

Printed on textured archival paper, this limited edition print preserves every brushstroke and every pause between them.`,
      src:"https://i.pinimg.com/736x/17/e2/0a/17e20a7e9c6f4499a64d5f8c8382ee68.jpg",
      tag:"New"
    },
    {
      name:"Echoes of Color",
      descr:`Morning coffee, late-night sketches — this mug has seen both.
Designed with one of my abstract pieces that explores balance and energy, it’s meant to remind you that creation starts small — even with a sip.`,
      src:"https://i.pinimg.com/1200x/29/75/b0/2975b01bdd3f02dac590f730d8bb12ac.jpg",
      tag:"New"
    },
   
  ]
  return (
  <>
      <section className="  max-w-7xl m-auto pb-22 pt-5 px-[2vw]">
        <div className="pt-10 relative overflow-hidden ">
          <small className="font-montez font-light italic text-8xl absolute top-10 left-20 z-10 text-[#FF6B00]">I am</small>
          <h1 className=" text-center uppercase font-gasoek text-[21.2rem] leading-none">Peace</h1>
        </div>

        <div className="px-3 flex justify-between pt-10">
          <div className=" font-bebas text-5xl uppercase max-w-md leading-[1.4] ">welcome to my world of <span className="bg-[#FF004C] text-white px-2 rotate-12!">colors</span>, <span className="bg-[#00B3FF] text-white px-2 rotate-12">stories</span>, and <span className="bg-[#FF6B00] text-white px-2 -rotate-12 relative">connection</span>.</div>
          <div className="max-w-sm flex flex-col gap-20">
            <small className=" font-elms tracking-wider uppercase text-xs leading-[1.8] block">
              Every piece you’ll find here carries a part of me, a memory, a question, a burst of emotion I couldn’t express in words.
              This is more than a portfolio. It’s my living diary, painted and sculpted for you to feel.
            </small>
            <Link href="#">
             <button className="flex gap-2 uppercase text-sm font-elms">
              See My Work

              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
              </svg>

             </button>
            </Link>
          </div>

        </div>
        {/* Subtext:
Every piece you’ll find here carries a part of me — a memory, a question, a burst of emotion I couldn’t express in words.
This is more than a portfolio. It’s my living diary, painted and sculpted for you to feel.

Manrope

Elms Sans
CTA Buttons:
🎨 See My Work | 🛍️ Shop Art */}
     
    </section>
    <section className="relative bg-[#242424] py-20 ">
      {/* <div className=" opacity-5 absolute -top-10 right-0 left-0 flex justify-center">
              <Image src={"https://cdn11.bigcommerce.com/s-hii7479o/images/stencil/original/products/10695/26999/earth__29291.1527016798.png?c=2"} alt={"globe"} height={1000} width={1000}/>
      </div> */}
     <div className="max-w-7xl m-auto px-[3vw]">
       <div className=" text-[#FFF]  pb-10 ">
        <h1 className=" font-semibold font-bebas capitalize  text-6xl pb-4  ">Own a Piece of My Story</h1>
        <p className="font-elms text-[#ffffffcc] max-w-3xl text-sm">I create art that I wish existed when I needed to feel understood.
              Each painting, print, or sculpture is born from a moment — joy, pain, stillness, or wonder — and I let my hands translate what my heart can’t say.
        </p>
      </div>
      <div className=" font-elms   grid grid-cols-3 gap-8 pb-10">
        {ProductsImage.map((product, index)=>{ 
          return (
         <div key={index} className="relative">
           <div  className="h-96 pb-6">
           <Image src={product.src} alt="new" height={1000} width={10000} className=" object-cover h-full w-full "/>
          </div>
          <div className="absolute top-2.5 right-2.5">
            <div className="bg-[#F20089] px-3 text-white">
              {product.tag}
            </div>
          </div>
          <div >
            <h2 className=" font-elms text-white font-bold pb-2">{product.name}</h2>
            <p className="text-[#ffffffcc] text-xs">{product.descr}</p>
          </div>
         </div>
        )})
        }
       
        
      </div>
      <div className=" flex justify-end">
        <p className="font-elms text-[#ffffff57] max-w-md text-xs">
          When you buy my art, you’re not just owning an object. You’re holding a story that once lived inside me.
Maybe, it’ll start to live inside you too.
        </p>
      </div>
     </div>
    </section>
    <section className="py-20">
      <div className="max-w-7xl m-auto px-[3vw] flex flex-col justify-center items-center gap-10">
        <div className="header bg-[#FF004C] px-2 -rotate-5 ">
        <h2 className="  text-center text-white font-bebas text-6xl uppercase">My Journey So Far</h2>
      </div>
      <p className="text-center font-montez text-4xl tracking-wider">
        I never planned to be an artist — I just never learned how to stop creating.

As a child, I’d spend hours watching colors dance across paper, wondering how something so simple could make me feel so alive. Over time, that curiosity became my voice.

I create because it helps me understand the world — and myself. My art is a collection of experiments, questions, and quiet discoveries. Some days I paint silence. Some days I paint chaos.

But beyond making art, I also create spaces — gatherings, exhibitions, and workshops — where artists and dreamers meet, talk, and share what moves them.
Because I’ve learned that art becomes something greater when we experience it together.

      </p>
      </div>
    </section>
  </>
  );
}
