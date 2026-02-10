
import Link from 'next/link';
import React from 'react';

const PopularSoundEffect = () => {
    return (
        <div className='my-2 md:container mx-auto p-4 md:p-10 lg:p-14'>
            <h1 className='text-3xl font-bold  text-center  mb-3'>Popular Sound Effect </h1>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                
                {/* card -1 */}
                <div className="card bg-base-100  shadow-sm">
                    <figure className='h-[200px]'>
                        <img
                        src="/p1.png"
                        alt="Shoes" />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">Anime Tones</h2>
                        <p>80 anime tone sound effects to download in both mp3 and wav formats. This dynamic collection of classic anime sound effects contains.</p>
                        <div className=" justify-center">
                        <Link href={"/components/productDetails"}><button className="btn btn-wide">Read More</button></Link>
                        </div>
                    </div>
                </div>

   {/* card -1 */}
                <div className="card bg-base-100  shadow-sm">
                    <figure className='h-[200px]'>
                        <img
                        src="/p3.png"
                        alt="Shoes" />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">Plasma Core Sampler</h2>
                        <p>80 anime tone sound effects to download in both mp3 and wav formats. This dynamic collection of classic anime sound effects contains.</p>
                        <div className=" justify-center">
                        <Link href={"/components/productDetails"}><button className="btn btn-wide">Read More</button></Link>
                        </div>
                    </div>
                </div>


   {/* card -1 */}
                <div className="card bg-base-100  shadow-sm">
                    <figure className='h-[200px]'>
                        <img
                        src="/p2.png"
                        alt="Shoes" />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">Sci-Fi Ul Tones</h2>
                        <p>80 anime tone sound effects to download in both mp3 and wav formats. This dynamic collection of classic anime sound effects contains.</p>
                        <div className=" justify-center">
                        <Link href={"/components/productDetails"}><button className="btn btn-wide">Read More</button></Link>
                        </div>
                    </div>
                </div>


   {/* card -1 */}
                <div className="card bg-base-100  shadow-sm">
                    <figure className='h-[200px]'>
                        <img
                        src="/p3.png"
                        alt="Shoes" />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">Cellphone Vibrate</h2>
                        <p>80 anime tone sound effects to download in both mp3 and wav formats. This dynamic collection of classic anime sound effects contains.</p>
                        <div className=" justify-center">
                        <Link href={"/components/productDetails"}><button className="btn btn-wide">Read More</button></Link>
                        </div>
                    </div>
                </div>


   {/* card -1 */}
                <div className="card bg-base-100  shadow-sm">
                    <figure className='h-[200px]'>
                        <img
                        src="/p1.png"
                        alt="Shoes" />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">Sci-Fi Computer Tones</h2>
                        <p>80 anime tone sound effects to download in both mp3 and wav formats. This dynamic collection of classic anime sound effects contains.</p>
                        <div className=" justify-center">
                        <Link href={"/components/productDetails"}><button className="btn btn-wide">Read More</button></Link>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default PopularSoundEffect;