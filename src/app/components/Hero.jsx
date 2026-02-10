import React from 'react';

const Hero = () => {
    return (
        <div className='mt-4 md:container mx-auto'>
            <div
  className="hero lg:h-[450px]"
  style={{
    backgroundImage:
      "url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuwhs5R-rtO8LmBcD_DH4a7L7QjQRDvOEzRA&s)",
  }}
>
  <div className="hero-overlay"></div>
  <div className="hero-content text-neutral-content text-center">
    <div className="max-w-md">
      <h1 className="mb-5 text-5xl font-bold">Sound Stories</h1>
      <p className="mb-5">
        Over 160,000 stunning sound effects (SFX) and over 650 royalty free music tracks free for commercial and non commercial use.
      </p>
      <button className="btn bg-gray-500 ">Explore</button>
    </div>
  </div>
</div>
        </div>
    );
};

export default Hero;