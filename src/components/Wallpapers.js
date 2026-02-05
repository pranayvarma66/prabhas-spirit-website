export default function Wallpapers() {

  const wallpapers = [
    "/images/FirstLook.jpg",
    "/images/FirstLook.jpg",
    "/images/FirstLook.jpg",
  ];

  return (
    <section className="bg-black py-16 text-white px-4">

      <h2 className="text-2xl md:text-4xl text-center mb-10 text-red-500">
        Wallpapers Download
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">

        {wallpapers.map((wall, index) => (
          <div key={index} className="text-center">

            <img
              src={wall}
              className="rounded-xl mb-4 w-full h-64 object-cover"
            />

            <a
              href={wall}
              download
              className="bg-red-600 px-4 py-2 rounded hover:bg-red-700"
            >
              Download
            </a>

          </div>
        ))}

      </div>

    </section>
  );
}
