import React from 'react';

const Footer = () => {
    return (
        <div>
            

            <footer className="footer sm:footer-horizontal bg-black text-base-content p-10">
  <div>
     
                        <img className='h-[100px] w-[80px]'
                        src="/logo1.png"
                        alt="Shoes" />
                    
    <p className='text-white'>
      With a growing library of over 160,000 free sound effects downloads and <br />
      more than 650 royalty free music tracks too, ZapSplat is one of the largest <br />
      free SFX libraries online. We{``}re trusted by over 2.6 million creatives who use 
      <br />our sound fx and music to bring their projects to life.
     
    </p>
  </div>
  <nav className='text-white'>
    <h6 className="footer-title">Quick Link</h6>
    <a className="link link-hover">Home</a>
     <a className="link link-hover">About us</a>
    <a className="link link-hover">Contact</a>
    <a className="link link-hover">Press kit</a>
    
  </nav>
  <nav className='text-white'>
    <h6 className="footer-title">Sound Effects Packs</h6>
    <a className="link link-hover">Anime Tones</a>
    <a className="link link-hover">Sci-Fi Ul Tones</a>
    <a className="link link-hover">Dark Cinematic Whooshes</a>

  </nav>
  <nav className='text-white'>
    <h6 className="footer-title">Lets talk</h6>
    <a className="link link-hover text-2xl font-mono">info@profunk.tearm</a>
    <a className="link link-hover">12/4 Azatutyan ave,
</a>
    <a className="link link-hover">Yerevan, Armenia</a>
  </nav>
</footer>



        </div>
    );
};

export default Footer;