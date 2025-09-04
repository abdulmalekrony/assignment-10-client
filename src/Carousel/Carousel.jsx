

import React from "react";

const Carousel = () => {
  return (
    <div className="carousel w-full h-[550px] rounded-2xl overflow-hidden shadow-xl">
      {/* Slide 1 */}
      <div id="slide1" className="carousel-item relative w-full">
        <img
          src="https://i.ibb.co.com/qLXwrvc2/travel-summer-accessories-blue-wood.jpg"
          className="w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20 flex flex-col items-center justify-center text-center text-white p-6">
          <h2 className="text-4xl font-bold mb-4">Discover New Passions</h2>
          <p className="max-w-xl text-lg">
            HobbyHub brings people together to share creativity, learn skills,
            and explore hobbies that make life exciting.
          </p>
        </div>
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide4" className="btn btn-circle">❮</a>
          <a href="#slide2" className="btn btn-circle">❯</a>
        </div>
      </div>

      {/* Slide 2 */}
      <div id="slide2" className="carousel-item relative w-full">
        <img
          src="https://i.ibb.co.com/9kFY2LKJ/travel-still-life-pack.jpg"
          className="w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex flex-col items-center justify-center text-center text-white p-6">
          <h2 className="text-4xl font-bold mb-4">Connect with Creators</h2>
          <p className="max-w-xl text-lg">
            Join communities, share your projects, and get inspired by people
            who love what you love.
          </p>
        </div>
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide1" className="btn btn-circle">❮</a>
          <a href="#slide3" className="btn btn-circle">❯</a>
        </div>
      </div>

      {/* Slide 3 */}
      <div id="slide3" className="carousel-item relative w-full">
        <img
          src="https://i.ibb.co.com/7tsyvKjd/headphones-pencil-case-near-lunchbox.jpg"
          className="w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20 flex flex-col items-center justify-center text-center text-white p-6">
          <h2 className="text-4xl font-bold mb-4">Learn & Share Skills</h2>
          <p className="max-w-xl text-lg">
            From music and art to coding and photography — HobbyHub helps you
            grow while sharing your journey.
          </p>
        </div>
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide2" className="btn btn-circle">❮</a>
          <a href="#slide4" className="btn btn-circle">❯</a>
        </div>
      </div>

      {/* Slide 4 */}
      <div id="slide4" className="carousel-item relative w-full">
        <img
          src="https://i.ibb.co.com/8g8gcf9W/digital-camera-cellphone-stationery-yellow-background.jpg"
          className="w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex flex-col items-center justify-center text-center text-white p-6">
          <h2 className="text-4xl font-bold mb-4">Your Hub for Creativity</h2>
          <p className="max-w-xl text-lg">
            Share your hobbies, inspire others, and make every day more creative
            with HobbyHub.
          </p>
        </div>
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide3" className="btn btn-circle">❮</a>
          <a href="#slide1" className="btn btn-circle">❯</a>
        </div>
      </div>
    </div>
  );
};

export default Carousel;
