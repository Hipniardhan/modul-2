function App() {
  return (
    <>
      <div className="flex justify-center p-10">
        <div className="carousel rounded-box w-100 ">
          <div className="carousel-item w-full">
            <img
              src="https://img.daisyui.com/images/stock/photo-1559703248-dcaaec9fab78.webp"
              className="w-full"
              alt="Tailwind CSS Carousel component"
            />
          </div>
          <div className="carousel-item w-full">
            <img
              src="https://img.daisyui.com/images/stock/photo-1565098772267-60af42b81ef2.webp"
              className="w-full"
              alt="Tailwind CSS Carousel component"
            />
          </div>
          <div className="carousel-item w-full">
            <img
              src="https://img.daisyui.com/images/stock/photo-1572635148818-ef6fd45eb394.webp"
              className="w-full"
              alt="Tailwind CSS Carousel component"
            />
          </div>
          <div className="carousel-item w-full">
            <img
              src="https://img.daisyui.com/images/stock/photo-1494253109108-2e30c049369b.webp"
              className="w-full"
              alt="Tailwind CSS Carousel component"
            />
          </div>
          <div className="carousel-item w-full">
            <img
              src="https://img.daisyui.com/images/stock/photo-1550258987-190a2d41a8ba.webp"
              className="w-full"
              alt="Tailwind CSS Carousel component"
            />
          </div>
          <div className="carousel-item w-full">
            <img
              src="https://img.daisyui.com/images/stock/photo-1559181567-c3190ca9959b.webp"
              className="w-full"
              alt="Tailwind CSS Carousel component"
            />
          </div>
          <div className="carousel-item w-full">
            <img
              src="https://img.daisyui.com/images/stock/photo-1601004890684-d8cbf643f5f2.webp"
              className="w-full"
              alt="Tailwind CSS Carousel component"
            />
          </div>
        </div>
      </div>
      {/* Untuk sm, md, lg di tailwind ini sama halnya mengatur @media-screen */}
      <h1 className="text-red-500 text-2xl sm:text-yellow-300 md:text-green-700 md:text-4xl lg:text-red-800">
        HALO
      </h1>
      {/* kalau dibawah ini untuk menggunakan padding dan margin */}
      <h2 className="bg-red-300 p-5 pt-5 m-10">Purwadhika</h2>
      {/* <Button text="Submit" backgroundColor="red" /> */}

      {/* grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:grid-cols-5">
        <div className="bg-red-500">1</div>
        <div className="bg-red-500">2</div>
        <div className="bg-red-500">3</div>
        <div className="bg-red-500">4</div>
        <div className="bg-red-500">5</div>
      </div>
      <div className="flex justify-center items-center pt-10">
        <button className="btn btn-warning aura aura-glow">Warning</button>
      </div>

      {/*  Flexbox */}
      <div className="flex justify-end items-center">
        <h1 className="text-[200px] text-[#aa87af] p-0 m-0"> Anjai Mabar</h1>
      </div>

      {/* grid */}
      <div className="grid grid-cols-4 grid-rows-3 gap-5">
        <div className="bg-red-500 col-span-2 row-span-2">1</div>
        <div className="bg-red-500">2</div>
        <div className="bg-red-500">3</div>
        <div className="bg-red-500">4</div>
        <div className="bg-red-500">5</div>
      </div>

      {/*  Flexbox */}
      <div className="flex justify-end items-center">
        <h1 className="text-[240px] text-[#aa87af]"> Anjai Mabar</h1>
      </div>
    </>
  );
}

export default App;
