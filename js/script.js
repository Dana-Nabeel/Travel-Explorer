// navbar styling on scroll
const navbar = document.querySelector("nav");
window.onscroll = () => {
  const logo = navbar.querySelectorAll("a.logo , button");
  const links = navbar.querySelectorAll("a:not(.logo)");
  if (window.scrollY > 50) {
    navbar.classList.remove("bg-transparent");
    navbar.classList.add("bg-[#faf8f4]/90", "backdrop-blur-sm", "shadow-lg");
    // nav elements style
    logo.forEach((el) => {
      el.classList.replace("text-white", "text-[#3d2b1f]");
      //  nav button style
      el.classList.contains("border-white/50")
        ? el.classList.replace("border-white/50", "border-[#8b7355]")
        : null;
    });
    links.forEach((link) =>
      link.classList.replace("text-white/95", "text-[#8b7355]"),
    );
  } else {
    navbar.classList.remove("bg-[#faf8f4]/90", "backdrop-blur-sm", "shadow-lg");
    navbar.classList.add("bg-transparent");
    // nav elements style
    logo.forEach((el) => {
      el.classList.replace("text-[#3d2b1f]", "text-white");
      // nav button style
      el.classList.contains("border-[#8b7355]")
        ? el.classList.replace("border-[#8b7355]", "border-white/50")
        : null;
    });
    links.forEach((link) =>
      link.classList.replace("text-[#8b7355]", "text-white/95"),
    );
  }
};

// menu in mobile
const menuBtn =document.querySelector('.menu-icon')
const mobileMenu = document.querySelector('.mobile-menu')

menuBtn.onclick = () => {
  mobileMenu.classList.toggle('hidden')
  mobileMenu.classList.toggle('flex')
}
mobileMenu.querySelectorAll('a , button').forEach(el => {
    el.onclick = () => {
        mobileMenu.classList.replace('flex' , 'hidden')
    }
})

// current weather fetching
const API_WKey = 'd691c8d14ff32a2c14d349ce22b22179'

// weather icons mapping
function setIcon(iconCode) {
  const url = `https://openweathermap.org/img/wn/${iconCode}@2x.png`

  const weatherIcon = document.querySelector('.weather-icon')
  weatherIcon.innerHTML = `<img class="block drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)] w-14 h-14" src="${url}" alt="weather icon">`
}
// current weather fetching
function updateWeatherUI({iconCode , temp , desc , city}) {
  if(iconCode) setIcon(iconCode)
  if (temp !== undefined) document.querySelector('.weather-temp').textContent = temp
  if (desc !== undefined) document.querySelector('.weather-desc').textContent = desc
  if (city !== undefined) document.querySelector('.current-location').textContent = city.toUpperCase()
}

// الطقس الحالي حسب موقع المستخدم
async function fetchWeather(lat, lon) {
  updateWeatherUI({temp: '--°C', desc: '', city: 'Fetching weather ...', iconCode: null})
  try {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_WKey}&units=metric`)
    
    const data = await res.json()

    updateWeatherUI({
      iconCode: data.weather[0].icon,
      temp: Math.round(data.main.temp) + "°C",
      desc: data.weather[0].description,
      city: data.name.toUpperCase()
    })
  } catch (err) {
    updateWeatherUI({temp: '--°C', desc: 'Unable to fetch weather', city: '', iconCode: null})
    console.error(err); 
  }
}
// لو المستخدم لم يسمح بالوصول للموقع
navigator.geolocation.getCurrentPosition((pos) => fetchWeather(pos.coords.latitude, pos.coords.longitude), (err) => {
  updateWeatherUI({temp: '--°C', desc: 'Location access denied', city: '', iconCode: null})
  console.error(err);
})
